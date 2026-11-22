import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatOption } from '@angular/material/core';
import { MatFormField } from '@angular/material/form-field';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { CategoryModel, Level, Track, levelOf, trackInfo } from '@features/questions/question';
import { Answer } from '@features/questions/components/answer/answer';
import { RichText } from '@shared/ui/content-blocks/rich-text';
import { RATINGS, REVIEWS_KEY } from '@features/questions/reviews';
import { readJson, readString, writeJson, writeString } from '@core/storage/storage';

export interface MockItem {
  /** Stable question id: mastered, starred and ratings are keyed by it. */
  id: string;
  /** Question text, for display. */
  q: string;
  cat: CategoryModel;
}

type Rating = 'nailed' | 'shaky' | 'blanked' | 'skipped';
type Phase = 'setup' | 'question' | 'summary';

interface MockResult {
  item: MockItem;
  rating: Rating;
  seconds: number;
}

/** Last self-rating per question, used to bring weak questions back sooner. */
interface Review {
  r: Exclude<Rating, 'skipped'>;
  t: number;
}

/** Topics answered as a longer whiteboard-style discussion get more thinking time. */
const LONG_FORM_TOPICS = new Set([
  'frontend-system-design',
  'coding-round',
  'nodejs-system-design',
  'nodejs-coding-round',
  'fullstack-scenarios',
  'lld-design',
]);
const SECONDS_SHORT = 120;
const SECONDS_LONG = 300;
const SESSION_SIZES = [5, 10, 20];
/** Stored session size meaning "every question in the pool". */
const ALL = 1000;
/** Offer "All" only when the pool is small enough for one sitting. */
const ALL_LIMIT = 30;

/** Which questions a session draws from; matches the page's status filter. */
export type MockFocus = 'all' | 'unprepared' | 'starred';
const SIZE_KEY = 'prep_mock_size';
const LEVEL_KEY = 'prep_mock_level';
const FOCUS_KEY = 'prep_mock_focus';
const topicKey = (track: Track) => `prep_mock_topic_${track}`;

/** The topic last used in Mock Me for this track, if it still exists ('' = all topics). */
function readSavedTopic(track: Track, topics: CategoryModel[]): string {
  const id = readString(topicKey(track)) ?? '';
  return topics.some((t) => t.id === id) ? id : '';
}
const TIMER_KEY = 'prep_mock_timer';
const DAY_MS = 24 * 60 * 60 * 1000;

const RATING_LABEL: Record<Rating, string> = {
  nailed: 'Nailed it',
  shaky: 'Shaky',
  blanked: 'Blanked',
  skipped: 'Skipped',
};

/**
 * Weighted shuffle (Efraimidis–Spirakis): every item appears exactly once, but
 * heavier items tend to come earlier in the order.
 */
function weightedShuffle<T>(items: T[], weight: (item: T) => number): T[] {
  return items
    .map((item) => ({ item, key: Math.pow(Math.random(), 1 / weight(item)) }))
    .sort((a, b) => b.key - a.key)
    .map((x) => x.item);
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * Mock Me: a timed mock interview over the questions currently on screen.
 * Runs either a fixed-length session that ends in a summary, or endless free practice.
 */
@Component({
  selector: 'app-mock-interview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Answer,
    FormField,
    RichText,
    MatButton,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatFormField,
    MatIconButton,
    MatOption,
    MatProgressBar,
    MatSelect,
    MatSlideToggle,
  ],
  host: {
    role: 'dialog',
    'aria-modal': 'true',
    'aria-label': 'Mock interview',
    tabindex: '-1',
  },
  template: `
    <div class="mock-stage">
      <div class="glass-panel animate-fade-in spotlight-card">
        <!-- Header -->
        <div class="flex-between">
          <span class="spotlight-label">
            <i class="ti ti-dice-5 text-[14px]"></i>
            Mock Interview
            @if (phase() === 'question') {
              <span class="mock-count">
                @if (isSession()) {
                  Question {{ position() }} of {{ deckSize() }}
                } @else {
                  Free practice · {{ position() }} / {{ deckSize() }}
                }
              </span>
            }
          </span>
          <div class="mock-top-actions">
            @if (phase() === 'question') {
              <button
                type="button"
                class="mock-clock btn-xs"
                [matButton]="timeUp() && !revealed() ? 'tonal' : 'outlined'"
                [attr.data-tone]="timeUp() && !revealed() ? 'warning' : 'neutral'"
                [attr.aria-pressed]="timerEnabled()"
                [attr.aria-label]="timerEnabled() ? null : 'Timer off'"
                [title]="timerEnabled() ? 'Turn timer off (T)' : 'Turn timer on (T)'"
                (click)="toggleTimer()"
              >
                <i
                  matButtonIcon
                  [class]="'ti ' + (timerEnabled() ? 'ti-clock' : 'ti-clock-off')"
                ></i>
                @if (timerEnabled()) {
                  {{ timeUp() ? "Time's up" : clock() }}
                }
              </button>
            }
            <button
              matIconButton
              type="button"
              class="btn-xs"
              data-tone="neutral"
              aria-label="Close mock interview"
              (click)="phase() === 'question' ? end() : closed.emit()"
              [title]="
                phase() === 'question' && results().length ? 'End session (Esc)' : 'Close (Esc)'
              "
            >
              <i class="ti ti-x"></i>
            </button>
          </div>
        </div>

        @switch (phase()) {
          <!-- Setup -->
          @case ('setup') {
            <div class="mock-setup">
              <p class="mock-intro">
                Answer out loud, reveal the model answer, then rate yourself. Weak and unmastered
                questions come up first.
              </p>

              <!-- Scope: Mock Me's own, separate from the Q&A list's filters -->
              <section class="mock-group" aria-labelledby="mock-scope-title">
                <h3 class="mock-group-title" id="mock-scope-title">Questions from</h3>

                <div class="mock-field">
                  <span class="mock-field-label" id="mock-topic-label">Topic</span>
                  <mat-form-field class="mock-select">
                    <mat-select
                      id="mock-topic"
                      aria-labelledby="mock-topic-label"
                      [formField]="scopeForm.topic"
                    >
                      @for (id of topicIds(); track id) {
                        <mat-option [value]="id">{{ topicName(id) }}</mat-option>
                      }
                    </mat-select>
                  </mat-form-field>
                </div>

                <div class="mock-field">
                  <span class="mock-field-label" id="mock-level-label">Level</span>
                  <mat-button-toggle-group
                    aria-labelledby="mock-level-label"
                    [hideSingleSelectionIndicator]="true"
                    [value]="level()"
                    (change)="setLevel($event.value)"
                  >
                    @for (l of levelOptions; track l.id) {
                      <mat-button-toggle [value]="l.id">{{ l.label }}</mat-button-toggle>
                    }
                  </mat-button-toggle-group>
                </div>

                <div class="mock-field">
                  <span class="mock-field-label" id="mock-focus-label">Focus</span>
                  <mat-button-toggle-group
                    aria-labelledby="mock-focus-label"
                    [hideSingleSelectionIndicator]="true"
                    [value]="focus()"
                    (change)="setFocus($event.value)"
                  >
                    @for (f of focusOptions; track f.id) {
                      <mat-button-toggle [value]="f.id" [title]="f.hint">{{
                        f.label
                      }}</mat-button-toggle>
                    }
                  </mat-button-toggle-group>
                </div>

                <p class="mock-scope" aria-live="polite">
                  @if (pool().length) {
                    <strong>{{ pool().length }}</strong>
                    question{{ pool().length === 1 ? '' : 's' }} in scope
                  } @else {
                    No questions match.
                    @if (scopeNarrowed()) {
                      <button class="text-link" type="button" (click)="resetScope()">
                        Use all {{ trackLabel() }} questions
                      </button>
                    }
                  }
                </p>
              </section>

              @if (pool().length) {
                <section class="mock-group" aria-labelledby="mock-session-title">
                  <h3 class="mock-group-title" id="mock-session-title">Session</h3>

                  <div class="mock-field">
                    <span class="mock-field-label" id="mock-size-label">Length</span>
                    <mat-button-toggle-group
                      aria-labelledby="mock-size-label"
                      [hideSingleSelectionIndicator]="true"
                      [value]="sizeValue()"
                      (change)="setSize($event.value)"
                    >
                      @for (c of sizeChips(); track c.value) {
                        <mat-button-toggle [value]="c.value">{{ c.label }}</mat-button-toggle>
                      }
                    </mat-button-toggle-group>
                  </div>

                  <div class="mock-field">
                    <span class="mock-field-label">Timer</span>
                    <mat-slide-toggle
                      hideIcon
                      aria-label="Thinking timer"
                      [checked]="timerEnabled()"
                      (change)="toggleTimer()"
                    />
                    <span class="mock-switch-text">
                      {{ timerEnabled() ? 'Thinking timer on' : 'Thinking timer off' }}
                      <span class="mock-switch-help"
                        >2 min per question · 5 for design & coding</span
                      >
                    </span>
                  </div>
                </section>

                <div class="mock-actions">
                  <button matButton="filled" type="button" class="btn-m" (click)="startSession()">
                    <i matButtonIcon class="ti ti-player-play"></i>
                    Start {{ effectiveSize() }}-question session
                    <kbd class="mock-kbd-inline">Enter</kbd>
                  </button>
                  <button
                    matButton="tonal"
                    data-tone="neutral"
                    type="button"
                    class="btn-m"
                    (click)="startFree()"
                  >
                    <i matButtonIcon class="ti ti-infinity"></i>
                    Free practice
                  </button>
                </div>
              }
            </div>
          }

          <!-- Question -->
          @case ('question') {
            @if (current(); as item) {
              @if (timerEnabled()) {
                <mat-progress-bar
                  mode="determinate"
                  class="mock-timer progress-xs"
                  aria-hidden="true"
                  [class.mock-timer--low]="secondsLeft() <= 30"
                  [value]="(secondsLeft() / (secondsTotal() || 1)) * 100"
                />
              }

              <div class="spotlight-q-box">
                <p class="spotlight-q-text">"<app-rich-text [text]="item.q" />"</p>
                <div class="mock-tags">
                  <span
                    class="spotlight-cat-tag"
                    [style.color]="item.cat.color"
                    [style.background]="item.cat.color + '18'"
                    >{{ item.cat.title }}</span
                  >
                  @if (prepared().has(item.id)) {
                    <span class="badge" data-tone="positive"
                      ><i class="ti ti-circle-check"></i> Mastered</span
                    >
                  }
                  @if (lastReview(item.id); as r) {
                    <span class="badge" [attr.data-tone]="ratingTone[r]">
                      Last time: {{ ratingLabel[r] }}
                    </span>
                  }
                </div>
              </div>

              @if (revealed()) {
                <div class="spotlight-answer animate-fade-in">
                  <app-answer [categoryId]="item.cat.id" [questionId]="item.id" />
                </div>

                <div class="mock-rate">
                  <span class="mock-field-label">How did you do?</span>
                  <div class="flex-wrap-gap">
                    @for (r of ratings; track r.value) {
                      <button
                        matButton="tonal"
                        type="button"
                        [attr.data-tone]="ratingTone[r.value]"
                        [title]="r.key"
                        (click)="rate(r.value)"
                      >
                        <i matButtonIcon [class]="'ti ' + r.icon"></i>
                        {{ r.label }}
                        <kbd class="mock-kbd">{{ r.key }}</kbd>
                      </button>
                    }
                  </div>
                </div>
              }

              <div class="flex-wrap-gap">
                <button
                  matButton="tonal"
                  type="button"
                  [attr.data-tone]="timeUp() && !revealed() ? 'warning' : 'neutral'"
                  title="Space"
                  (click)="toggleReveal()"
                >
                  <i matButtonIcon [class]="'ti ' + (revealed() ? 'ti-eye-off' : 'ti-eye')"></i>
                  {{ revealed() ? 'Hide Answer' : 'Reveal Answer' }}
                </button>
                <button
                  matButton="tonal"
                  data-tone="neutral"
                  type="button"
                  title="N"
                  (click)="rate('skipped')"
                >
                  <i matButtonIcon class="ti ti-player-skip-forward"></i>
                  Skip
                </button>
                <a
                  matButton="tonal"
                  data-tone="neutral"
                  target="_blank"
                  rel="noopener"
                  [href]="docsUrl(item.q)"
                >
                  <i matButtonIcon class="ti ti-external-link"></i>
                  {{ docsLabel() }}
                </a>
                @if (results().length) {
                  <button
                    matButton="tonal"
                    data-tone="neutral"
                    type="button"
                    class="mock-end"
                    (click)="end()"
                  >
                    <i matButtonIcon class="ti ti-flag"></i>
                    End & see results
                  </button>
                }
              </div>
            }
          }

          <!-- Summary -->
          @case ('summary') {
            @let s = summary();
            <div class="mock-summary">
              <div class="mock-score">
                <div>
                  <span class="mock-score-val">{{ s.score }}%</span>
                  <span class="mock-score-label">score</span>
                </div>
                <div class="mock-score-stats">
                  <span class="mock-stat mock-stat--nailed">{{ s.counts.nailed }} nailed</span>
                  <span class="mock-stat mock-stat--shaky">{{ s.counts.shaky }} shaky</span>
                  <span class="mock-stat mock-stat--blanked">{{ s.counts.blanked }} blanked</span>
                  @if (s.counts.skipped) {
                    <span class="mock-stat">{{ s.counts.skipped }} skipped</span>
                  }
                  <span class="mock-stat">
                    <i class="ti ti-clock"></i> {{ s.totalTime }} total · {{ s.avgTime }} avg
                  </span>
                </div>
              </div>

              @if (s.weakTopics.length) {
                <div class="mock-field mock-field--col">
                  <span class="mock-field-label">Work on next</span>
                  <div class="mock-tags">
                    @for (t of s.weakTopics; track t.cat.id) {
                      <span
                        class="spotlight-cat-tag mock-weak"
                        [style.color]="t.cat.color"
                        [style.background]="t.cat.color + '18'"
                        >{{ t.cat.title }} · {{ t.missed }} missed</span
                      >
                    }
                  </div>
                </div>
              }

              <ol class="mock-results">
                @for (r of results(); track $index) {
                  <li class="mock-result">
                    <span class="mock-result-q"><app-rich-text [text]="r.item.q" /></span>
                    <span class="mock-result-meta">
                      <span class="badge" [attr.data-tone]="ratingTone[r.rating]">{{
                        ratingLabel[r.rating]
                      }}</span>
                      <span class="mock-result-time">{{ fmt(r.seconds) }}</span>
                    </span>
                  </li>
                }
              </ol>

              <div class="flex-wrap-gap">
                @if (s.missed.length) {
                  <button matButton="filled" type="button" title="R" (click)="retryMissed()">
                    <i matButtonIcon class="ti ti-repeat"></i>
                    Retry {{ s.missed.length }} missed
                  </button>
                  @if (s.unstarredMissed.length) {
                    <button
                      matButton="tonal"
                      data-tone="neutral"
                      type="button"
                      (click)="starMissed()"
                    >
                      <i matButtonIcon class="ti ti-star"></i>
                      Star {{ s.unstarredMissed.length }} missed
                    </button>
                  }
                }
                <button
                  type="button"
                  title="Enter"
                  [matButton]="s.missed.length ? 'tonal' : 'filled'"
                  [attr.data-tone]="s.missed.length ? 'neutral' : null"
                  (click)="phase.set('setup')"
                >
                  <i matButtonIcon class="ti ti-player-play"></i>
                  New session
                </button>
                <button matButton="tonal" data-tone="neutral" type="button" (click)="closed.emit()">
                  Done
                </button>
              </div>
            </div>
          }
        }
      </div>
    </div>
  `,
  styleUrl: './mock-interview.css',
})
export class MockInterview {
  /** Every topic of the current track. Mock Me picks its own scope from these. */
  topics = input.required<CategoryModel[]>();
  prepared = input.required<Set<string>>();
  starred = input.required<Set<string>>();
  mode = input<Track>('angular');
  protected readonly docsLabel = computed(() => trackInfo(this.mode()).docsLabel);
  protected readonly trackLabel = computed(() => trackInfo(this.mode()).label);

  // Mock Me's own scope, independent of the Q&A page's filters and remembered between sessions
  // (topic per track, since topic ids belong to one track)
  /** Topic picker model ('' = all topics of the track). */
  private readonly scopeModel = linkedSignal(() => ({
    topic: readSavedTopic(this.mode(), this.topics()),
  }));
  protected readonly scopeForm = form(this.scopeModel);
  protected readonly topicId = computed(() => this.scopeModel().topic || null);
  protected readonly level = signal<'all' | Level>(
    readJson<'all' | Level>(LEVEL_KEY, 'all', (v) => v === 'all' || v === 'core' || v === 'senior'),
  );
  protected readonly focus = signal<MockFocus>(
    readJson<MockFocus>(
      FOCUS_KEY,
      'all',
      (v) => v === 'all' || v === 'unprepared' || v === 'starred',
    ),
  );

  /** Questions in Mock Me's scope: topic, level and focus applied. */
  readonly pool = computed<MockItem[]>(() => {
    const topic = this.topicId();
    const level = this.level();
    const focus = this.focus();
    const prepared = this.prepared();
    const starred = this.starred();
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
  protected readonly scopeNarrowed = computed(
    () => !!this.topicId() || this.level() !== 'all' || this.focus() !== 'all',
  );

  setLevel(level: 'all' | Level) {
    this.level.set(level);
    writeJson(LEVEL_KEY, level);
  }

  setFocus(focus: MockFocus) {
    this.focus.set(focus);
    writeJson(FOCUS_KEY, focus);
  }

  protected readonly levelOptions: { id: 'all' | Level; label: string }[] = [
    { id: 'all', label: 'All levels' },
    { id: 'core', label: 'Core' },
    { id: 'senior', label: 'Senior' },
  ];
  /** Topic picker values: '' is "all topics"; ids map to titles through `topicName`. */
  protected readonly topicIds = computed(() => ['', ...this.topics().map((t) => t.id)]);
  protected readonly topicName = (id: string): string =>
    id ? (this.topics().find((t) => t.id === id)?.title ?? id) : `All ${this.trackLabel()} topics`;

  /** Length toggle value: the chip whose session count matches the effective size. */
  protected readonly sizeValue = computed(
    () => this.sizeChips().find((c) => c.count === this.effectiveSize())?.value ?? null,
  );

  protected readonly focusOptions: { id: MockFocus; label: string; hint: string }[] = [
    { id: 'all', label: 'Everything', hint: 'All questions; weak and unmastered ones come first' },
    { id: 'unprepared', label: 'Unmastered', hint: 'Only questions you have not mastered' },
    { id: 'starred', label: 'Starred', hint: 'Only questions you starred' },
  ];

  /**
   * Session sizes that make sense for this pool: the fixed sizes smaller than the pool,
   * plus "All" when the pool is small enough to go through in one sitting.
   */
  protected readonly sizeChips = computed(() => {
    const n = this.pool().length;
    const chips = SESSION_SIZES.filter((s) => s < n).map((s) => ({
      value: s,
      count: s,
      label: String(s),
    }));
    if (n <= ALL_LIMIT) chips.push({ value: ALL, count: n, label: `All (${n})` });
    return chips;
  });

  resetScope() {
    this.scopeModel.set({ topic: '' });
    this.setLevel('all');
    this.setFocus('all');
  }

  preparedChange = output<{ id: string; prepared: boolean }>();
  starQuestions = output<string[]>();
  closed = output<void>();

  readonly sizes = SESSION_SIZES;
  readonly ratings = RATINGS;
  readonly ratingLabel = RATING_LABEL;
  /** Status tone per rating, for buttons and badges. */
  protected readonly ratingTone: Record<Rating, string> = {
    nailed: 'positive',
    shaky: 'warning',
    blanked: 'negative',
    skipped: 'neutral',
  };
  readonly fmt = formatClock;

  phase = signal<Phase>('setup');
  isSession = signal(false);
  sessionSize = signal(
    readJson<number>(
      SIZE_KEY,
      SESSION_SIZES[0],
      (v) => v === ALL || SESSION_SIZES.includes(v as number),
    ),
  );
  effectiveSize = computed(() => {
    const n = this.pool().length;
    const size = this.sessionSize();
    // "All" is only offered for small pools; on a larger one (another topic, another day) a
    // saved "All" must not silently start a session with hundreds of questions
    return Math.min(size === ALL && n > ALL_LIMIT ? SESSION_SIZES[0] : size, n);
  });

  current = signal<MockItem | null>(null);
  revealed = signal(false);
  position = signal(0);
  deckSize = signal(0);
  results = signal<MockResult[]>([]);

  timerEnabled = signal(Boolean(readJson<boolean>(TIMER_KEY, true)));
  secondsLeft = signal(0);
  secondsTotal = signal(0);
  timeUp = computed(() => this.timerEnabled() && this.secondsLeft() <= 0);
  clock = computed(() => formatClock(this.secondsLeft()));

  private reviews = signal<Record<string, Review>>(readJson(REVIEWS_KEY, {}));
  private deck: MockItem[] = [];
  /** Free practice: identifies the pool the deck came from, so filter changes reshuffle. */
  private deckSignature = '';
  private questionStartedAt = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;

  summary = computed(() => {
    const results = this.results();
    const counts = { nailed: 0, shaky: 0, blanked: 0, skipped: 0 };
    for (const r of results) counts[r.rating]++;
    const rated = counts.nailed + counts.shaky + counts.blanked;
    const score = rated ? Math.round(((counts.nailed + counts.shaky * 0.5) / rated) * 100) : 0;
    const totalSeconds = results.reduce((sum, r) => sum + r.seconds, 0);

    const missed = results.filter((r) => r.rating !== 'nailed').map((r) => r.item);
    const starred = this.starred();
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
    // Remember the topic for this track
    effect(() => writeString(topicKey(this.mode()), this.scopeModel().topic));

    // Modal over the whole app: freeze the page behind, take keyboard focus, and
    // hand focus back to whatever opened it (the Mock Me button) on close.
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const opener = document.activeElement as HTMLElement | null;
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Keep Tab and screen readers out of the covered page. Only the page content is made inert:
    // The Material overlay container (Topic select panel) is a direct child of <body>, so it
    // isn't affected and stays usable.
    const background = [...document.querySelectorAll<HTMLElement>('app-nav, #main')].filter(
      (el) => !el.inert,
    );
    background.forEach((el) => (el.inert = true));
    afterNextRender(() => {
      // Move to <body> so page wrappers (z-index layers, fade-in transforms)
      // can't trap the fixed overlay under the nav or pin it to the top.
      document.body.appendChild(host);
      host.focus();
    });

    inject(DestroyRef).onDestroy(() => {
      this.stopTimer();
      host.remove();
      background.forEach((el) => (el.inert = false));
      document.body.style.overflow = bodyOverflow;
      opener?.focus?.();
    });
  }

  setSize(n: number) {
    this.sessionSize.set(n);
    writeJson(SIZE_KEY, n);
  }

  startSession() {
    const deck = this.shuffle(this.pool()).slice(0, this.effectiveSize());
    this.begin(deck, true);
  }

  startFree() {
    this.begin(this.shuffle(this.pool()), false);
    this.deckSignature = this.signatureOf(this.pool());
  }

  retryMissed() {
    const missed = this.summary().missed;
    if (missed.length)
      this.begin(
        weightedShuffle(missed, () => 1),
        true,
      );
  }

  starMissed() {
    this.starQuestions.emit(this.summary().unstarredMissed.map((m) => m.id));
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

  /** Records how the answer went, updates mastery, and moves on. */
  rate(rating: Rating) {
    const item = this.current();
    if (!item) return;

    const seconds = (Date.now() - this.questionStartedAt) / 1000;
    this.results.update((list) => [...list, { item, rating, seconds }]);

    if (rating !== 'skipped') {
      this.reviews.update((all) => ({ ...all, [item.id]: { r: rating, t: Date.now() } }));
      writeJson(REVIEWS_KEY, this.reviews());

      const isPrepared = this.prepared().has(item.id);
      if (rating === 'nailed' && !isPrepared)
        this.preparedChange.emit({ id: item.id, prepared: true });
      if (rating === 'blanked' && isPrepared)
        this.preparedChange.emit({ id: item.id, prepared: false });
    }

    if (this.isSession() && this.position() >= this.deck.length) {
      this.finish();
    } else {
      this.next();
    }
  }

  /** Ends the run: summary if anything was answered, otherwise just close. */
  end() {
    if (this.results().length) this.finish();
    else this.closed.emit();
  }

  lastReview(id: string): Review['r'] | null {
    return this.reviews()[id]?.r ?? null;
  }

  docsUrl(question: string): string {
    const q = encodeURIComponent(question);
    return `https://www.google.com/search?q=site%3A${trackInfo(this.mode()).docsSite}+${q}`;
  }

  /** Keyboard shortcuts while the card is open. Returns true if the key was handled. */
  handleKey(e: KeyboardEvent): boolean {
    // A held key would auto-repeat through skips and ratings; act on the first press only
    if (e.repeat) return e.key === ' ' || e.key === 'Enter';
    const onControl = !!(e.target as HTMLElement | null)?.closest('button, a');
    const phase = this.phase();

    if (e.key === 'Escape') {
      if (phase === 'question') this.end();
      else this.closed.emit();
      return true;
    }

    if (phase === 'setup') {
      if (e.key === 'Enter' && !onControl && this.pool().length) {
        this.startSession();
        return true;
      }
      return false;
    }

    if (phase === 'summary') {
      if (e.key === 'r' && this.summary().missed.length) {
        this.retryMissed();
        return true;
      }
      if (e.key === 'Enter' && !onControl) {
        this.phase.set('setup');
        return true;
      }
      return false;
    }

    switch (e.key) {
      case ' ':
        // Let Space activate a focused button or link as usual
        if (onControl) return false;
        this.toggleReveal();
        return true;
      case '1':
      case '2':
      case '3':
        if (!this.revealed()) return false;
        this.rate(RATINGS[Number(e.key) - 1].value);
        return true;
      case 'n':
        this.rate('skipped');
        return true;
      case 't':
        this.toggleTimer();
        return true;
      default:
        return false;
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
      // Free practice: reshuffle when the deck runs out or the filters changed
      const pool = this.pool();
      if (!pool.length) {
        this.end();
        return;
      }
      const signature = this.signatureOf(pool);
      if (signature !== this.deckSignature && this.position() < this.deck.length) {
        // Filters changed (or a rating moved a question out of the filter): keep the
        // remaining order, drop questions no longer visible, and add newly visible ones.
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

  /**
   * Unmastered, starred and recently missed questions tend to come up first;
   * questions nailed in the last few days come up later.
   */
  private shuffle(items: MockItem[]): MockItem[] {
    const prepared = this.prepared();
    const starred = this.starred();
    const reviews = this.reviews();
    const now = Date.now();
    return weightedShuffle(items, ({ id }) => {
      let w = prepared.has(id) ? 1 : 4;
      if (starred.has(id)) w += 2;
      const review = reviews[id];
      if (review?.r === 'blanked') w *= 3;
      else if (review?.r === 'shaky') w *= 2;
      else if (review?.r === 'nailed' && now - review.t < 3 * DAY_MS) w *= 0.5;
      return w;
    });
  }

  private signatureOf(pool: MockItem[]): string {
    return pool.map((p) => p.id).join('\u0000');
  }

  private startTimer(categoryId: string) {
    this.stopTimer();
    const total = LONG_FORM_TOPICS.has(categoryId) ? SECONDS_LONG : SECONDS_SHORT;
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
