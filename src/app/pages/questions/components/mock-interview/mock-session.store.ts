import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { readJson, readString, writeJson, writeString } from '@core/storage/storage';
import { CategoryModel, Level, Track, levelOf } from '@features/questions/question';
import { ProgressStore } from '@features/questions/progress.store';
import { RATINGS, Review, ReviewRating } from '@features/questions/reviews';

export interface MockItem {
  /** Stable question id: mastered, starred and ratings are keyed by it. */
  id: string;
  /** Question text, for display. */
  q: string;
  cat: CategoryModel;
}

export type MockRating = ReviewRating | 'skipped';
export type MockPhase = 'setup' | 'question' | 'summary';
/** Which questions a session draws from. */
export type MockFocus = 'all' | 'unprepared' | 'starred';

export interface MockResult {
  item: MockItem;
  rating: MockRating;
  seconds: number;
}

/** Result of a key press: ignored, handled, or a request to close Mock Me. */
export type KeyOutcome = 'ignored' | 'handled' | 'close';

/** Topics answered as a longer whiteboard-style discussion get more thinking time. */
const LONG_FORM_TOPICS = new Set([
  'frontend-system-design',
  'coding-round',
  'nodejs-system-design',
  'nodejs-coding-round',
  'fullstack-scenarios',
  'lld-design',
]);
export const SECONDS_SHORT = 120;
export const SECONDS_LONG = 300;
export const SESSION_SIZES = [5, 10, 20];
/** Stored session size meaning "every question in the pool". */
export const ALL = 1000;
/** Offer "All" only when the pool is small enough for one sitting. */
export const ALL_LIMIT = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export const SIZE_KEY = 'prep_mock_size';
export const LEVEL_KEY = 'prep_mock_level';
export const FOCUS_KEY = 'prep_mock_focus';
export const TIMER_KEY = 'prep_mock_timer';
export const topicKey = (track: Track) => `prep_mock_topic_${track}`;

/**
 * Weighted shuffle (Efraimidis–Spirakis): every item appears exactly once, but heavier items
 * tend to come earlier in the order.
 */
export function weightedShuffle<T>(items: readonly T[], weight: (item: T) => number): T[] {
  return items
    .map((item) => ({ item, key: Math.pow(Math.random(), 1 / weight(item)) }))
    .sort((a, b) => b.key - a.key)
    .map((x) => x.item);
}

/**
 * How strongly a question is pulled to the front of a deck: unmastered, starred and recently
 * missed questions come up sooner; questions nailed in the last three days come up later.
 */
export function questionWeight(
  id: string,
  ctx: {
    prepared: Set<string>;
    starred: Set<string>;
    reviews: Record<string, Review>;
    now: number;
  },
): number {
  let w = ctx.prepared.has(id) ? 1 : 4;
  if (ctx.starred.has(id)) w += 2;
  const review = ctx.reviews[id];
  if (review?.r === 'blanked') w *= 3;
  else if (review?.r === 'shaky') w *= 2;
  else if (review?.r === 'nailed' && ctx.now - review.t < 3 * DAY_MS) w *= 0.5;
  return w;
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function thinkingSeconds(categoryId: string): number {
  return LONG_FORM_TOPICS.has(categoryId) ? SECONDS_LONG : SECONDS_SHORT;
}

const isLevel = (v: unknown) => v === 'all' || v === 'core' || v === 'senior';
const isFocus = (v: unknown) => v === 'all' || v === 'unprepared' || v === 'starred';
const isSize = (v: unknown) => v === ALL || SESSION_SIZES.includes(v as number);

/**
 * Mock Me: scope (topic, level, focus), the deck, the session flow, the thinking timer and the
 * results summary. Ratings go through the shared ProgressStore, so mastery and "last time"
 * badges stay in step with the Q&A page. Provided by the MockInterview component.
 */
@Injectable()
export class MockSessionStore {
  private readonly progress = inject(ProgressStore);

  // ── Context from the page: the current track and its topics ──────────────
  private readonly track = signal<Track>('angular');
  readonly topics = signal<CategoryModel[]>([]);
  readonly mode = this.track.asReadonly();

  // ── Scope, independent of the Q&A list's filters and remembered between sessions ──
  /** Topic id, or '' for every topic of the track. Saved per track (topic ids belong to one). */
  readonly topic = signal('');
  readonly level = signal<'all' | Level>(readJson(LEVEL_KEY, 'all', isLevel));
  readonly focus = signal<MockFocus>(readJson(FOCUS_KEY, 'all', isFocus));
  readonly sessionSize = signal<number>(readJson(SIZE_KEY, SESSION_SIZES[0], isSize));
  readonly timerEnabled = signal(Boolean(readJson<boolean>(TIMER_KEY, true)));

  /** Questions in scope: topic, level and focus applied. */
  readonly pool = computed<MockItem[]>(() => {
    const topic = this.topic();
    const level = this.level();
    const focus = this.focus();
    const prepared = this.progress.prepared();
    const starred = this.progress.starred();
    const cats = topic ? this.topics().filter((c) => c.id === topic) : this.topics();
    return cats.flatMap((cat) =>
      cat.questions
        .filter(
          (q) =>
            (level === 'all' || levelOf(q) === level) &&
            (focus === 'unprepared'
              ? !prepared.has(q.id)
              : focus === 'starred'
                ? starred.has(q.id)
                : true),
        )
        .map((q) => ({ id: q.id, q: q.text, cat })),
    );
  });

  /** Scope differs from the defaults (all topics, all levels, everything). */
  readonly scopeNarrowed = computed(
    () => !!this.topic() || this.level() !== 'all' || this.focus() !== 'all',
  );

  /**
   * Session sizes that make sense for this pool: the fixed sizes smaller than the pool, plus
   * "All" when the pool is small enough to go through in one sitting.
   */
  readonly sizeChips = computed(() => {
    const n = this.pool().length;
    const chips = SESSION_SIZES.filter((s) => s < n).map((s) => ({
      value: s,
      count: s,
      label: String(s),
    }));
    if (n <= ALL_LIMIT) chips.push({ value: ALL, count: n, label: `All (${n})` });
    return chips;
  });

  /** Questions a session will actually have. */
  readonly effectiveSize = computed(() => {
    const n = this.pool().length;
    const size = this.sessionSize();
    // "All" is only offered for small pools; on a larger one (another topic, another day) a
    // saved "All" must not silently start a session with hundreds of questions
    return Math.min(size === ALL && n > ALL_LIMIT ? SESSION_SIZES[0] : size, n);
  });

  /** Length toggle value: the chip whose count matches the effective size. */
  readonly sizeValue = computed(
    () => this.sizeChips().find((c) => c.count === this.effectiveSize())?.value ?? null,
  );

  // ── Session ──────────────────────────────────────────────────────────────
  readonly phase = signal<MockPhase>('setup');
  readonly isSession = signal(false);
  readonly current = signal<MockItem | null>(null);
  readonly revealed = signal(false);
  readonly position = signal(0);
  readonly deckSize = signal(0);
  readonly results = signal<MockResult[]>([]);

  readonly secondsLeft = signal(0);
  readonly secondsTotal = signal(0);
  readonly timeUp = computed(() => this.timerEnabled() && this.secondsLeft() <= 0);
  readonly clock = computed(() => formatClock(this.secondsLeft()));

  private deck: MockItem[] = [];
  /** Free practice: identifies the pool the deck came from, so scope changes reshuffle. */
  private deckSignature = '';
  private questionStartedAt = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;

  readonly summary = computed(() => {
    const results = this.results();
    const counts = { nailed: 0, shaky: 0, blanked: 0, skipped: 0 };
    for (const r of results) counts[r.rating]++;
    const rated = counts.nailed + counts.shaky + counts.blanked;
    const score = rated ? Math.round(((counts.nailed + counts.shaky * 0.5) / rated) * 100) : 0;
    const totalSeconds = results.reduce((sum, r) => sum + r.seconds, 0);

    const missed = results.filter((r) => r.rating !== 'nailed').map((r) => r.item);
    const starred = this.progress.starred();
    const byTopic = new Map<string, { cat: CategoryModel; missed: number }>();
    for (const item of missed) {
      const t = byTopic.get(item.cat.id) ?? { cat: item.cat, missed: 0 };
      t.missed++;
      byTopic.set(item.cat.id, t);
    }

    return {
      counts,
      score,
      totalTime: formatClock(totalSeconds),
      avgTime: formatClock(results.length ? totalSeconds / results.length : 0),
      missed,
      unstarredMissed: missed.filter((m) => !starred.has(m.id)),
      weakTopics: [...byTopic.values()].sort((a, b) => b.missed - a.missed).slice(0, 3),
    };
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTimer());
  }

  /** Sets the track and its topics, and restores the topic last used for that track. */
  setContext(track: Track, topics: CategoryModel[]) {
    this.track.set(track);
    this.topics.set(topics);
    const saved = readString(topicKey(track)) ?? '';
    this.topic.set(topics.some((t) => t.id === saved) ? saved : '');
  }

  setTopic(id: string) {
    this.topic.set(id);
    writeString(topicKey(this.track()), id);
  }

  setLevel(level: 'all' | Level) {
    this.level.set(level);
    writeJson(LEVEL_KEY, level);
  }

  setFocus(focus: MockFocus) {
    this.focus.set(focus);
    writeJson(FOCUS_KEY, focus);
  }

  setSize(n: number) {
    this.sessionSize.set(n);
    writeJson(SIZE_KEY, n);
  }

  resetScope() {
    this.setTopic('');
    this.setLevel('all');
    this.setFocus('all');
  }

  startSession() {
    this.begin(this.shuffle(this.pool()).slice(0, this.effectiveSize()), true);
  }

  startFree() {
    this.begin(this.shuffle(this.pool()), false);
    this.deckSignature = signatureOf(this.pool());
  }

  retryMissed() {
    const missed = this.summary().missed;
    if (missed.length)
      this.begin(
        weightedShuffle(missed, () => 1),
        true,
      );
  }

  /** Ids of missed questions not starred yet; stars them. */
  starMissed() {
    this.progress.starAll(this.summary().unstarredMissed.map((m) => m.id));
  }

  newSession() {
    this.phase.set('setup');
  }

  toggleReveal() {
    const revealed = !this.revealed();
    this.revealed.set(revealed);
    // Stop the clock once the answer is out; it stays stopped if hidden again
    if (revealed) this.stopTimer();
  }

  toggleTimer() {
    const enabled = !this.timerEnabled();
    this.timerEnabled.set(enabled);
    writeJson(TIMER_KEY, enabled);
    const item = this.current();
    if (this.phase() !== 'question' || !item) return;
    if (enabled && !this.revealed()) this.startTimer(item.cat.id);
    else this.stopTimer();
  }

  /** Records how the answer went (updating mastery through the progress store) and moves on. */
  rate(rating: MockRating) {
    const item = this.current();
    if (!item) return;

    const seconds = (Date.now() - this.questionStartedAt) / 1000;
    this.results.update((list) => [...list, { item, rating, seconds }]);
    if (rating !== 'skipped') this.progress.rate(item.id, rating);

    if (this.isSession() && this.position() >= this.deck.length) this.finish();
    else this.next();
  }

  /** Ends the run: the summary if anything was answered. Returns true when Mock Me should close. */
  end(): boolean {
    if (!this.results().length) return true;
    this.finish();
    return false;
  }

  lastRating(id: string): ReviewRating | null {
    return this.progress.lastRating(id);
  }

  isPrepared(id: string): boolean {
    return this.progress.prepared().has(id);
  }

  /**
   * Keyboard shortcuts while Mock Me is open. `onControl` is true when focus is on a button or
   * link, so Space and Enter keep their usual meaning there.
   */
  handleKey(key: string, opts: { repeat?: boolean; onControl?: boolean } = {}): KeyOutcome {
    // A held key would auto-repeat through skips and ratings; act on the first press only
    if (opts.repeat) return key === ' ' || key === 'Enter' ? 'handled' : 'ignored';
    const phase = this.phase();

    if (key === 'Escape') return phase === 'question' && !this.end() ? 'handled' : 'close';

    if (phase === 'setup') {
      if (key === 'Enter' && !opts.onControl && this.pool().length) {
        this.startSession();
        return 'handled';
      }
      return 'ignored';
    }

    if (phase === 'summary') {
      if (key === 'r' && this.summary().missed.length) {
        this.retryMissed();
        return 'handled';
      }
      if (key === 'Enter' && !opts.onControl) {
        this.newSession();
        return 'handled';
      }
      return 'ignored';
    }

    switch (key) {
      case ' ':
        if (opts.onControl) return 'ignored';
        this.toggleReveal();
        return 'handled';
      case '1':
      case '2':
      case '3':
        if (!this.revealed()) return 'ignored';
        this.rate(RATINGS[Number(key) - 1].value);
        return 'handled';
      case 'n':
        this.rate('skipped');
        return 'handled';
      case 't':
        this.toggleTimer();
        return 'handled';
      default:
        return 'ignored';
    }
  }

  private begin(deck: MockItem[], session: boolean) {
    if (!deck.length) return;
    this.deck = deck;
    this.deckSignature = '';
    this.isSession.set(session);
    this.results.set([]);
    this.position.set(0);
    this.deckSize.set(deck.length);
    this.phase.set('question');
    this.next();
  }

  private next() {
    if (!this.isSession()) {
      // Free practice: reshuffle when the deck runs out or the scope changed
      const pool = this.pool();
      if (!pool.length) {
        this.end();
        return;
      }
      const signature = signatureOf(pool);
      if (signature !== this.deckSignature && this.position() < this.deck.length) {
        // Scope changed (or a rating moved a question out of it): keep the remaining order,
        // drop questions no longer in scope, and add newly included ones.
        const visible = new Set(pool.map((p) => p.id));
        const inDeck = new Set(this.deck.map((d) => d.id));
        const remaining = this.deck.slice(this.position()).filter((d) => visible.has(d.id));
        const added = this.shuffle(pool.filter((p) => !inDeck.has(p.id)));
        const done = this.deck.slice(0, this.position()).filter((d) => visible.has(d.id));
        this.deck = [...done, ...remaining, ...added];
        this.position.set(done.length);
        this.deckSize.set(this.deck.length);
        this.deckSignature = signature;
      }
      if (this.position() >= this.deck.length) {
        const deck = this.shuffle(pool);
        // Don't open a new round with the question that was just on screen
        const last = this.current()?.id;
        if (deck.length > 1 && deck[0].id === last) deck.push(deck.shift()!);
        this.deck = deck;
        this.deckSignature = signature;
        this.position.set(0);
        this.deckSize.set(deck.length);
      }
    }

    const item = this.deck[this.position()];
    this.position.update((n) => n + 1);
    this.current.set(item);
    this.revealed.set(false);
    this.questionStartedAt = Date.now();
    this.startTimer(item.cat.id);
  }

  private finish() {
    this.stopTimer();
    this.current.set(null);
    this.phase.set('summary');
  }

  private shuffle(items: MockItem[]): MockItem[] {
    const ctx = {
      prepared: this.progress.prepared(),
      starred: this.progress.starred(),
      reviews: this.progress.reviews(),
      now: Date.now(),
    };
    return weightedShuffle(items, ({ id }) => questionWeight(id, ctx));
  }

  private startTimer(categoryId: string) {
    this.stopTimer();
    const total = thinkingSeconds(categoryId);
    this.secondsTotal.set(total);
    this.secondsLeft.set(total);
    if (!this.timerEnabled()) return;
    this.timerId = setInterval(() => {
      const left = this.secondsLeft() - 1;
      this.secondsLeft.set(left);
      if (left <= 0) this.stopTimer();
    }, 1000);
  }

  private stopTimer() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

function signatureOf(pool: MockItem[]): string {
  return pool.map((p) => p.id).join('\u0000');
}
