import { TestBed } from '@angular/core/testing';
import { CategoryModel } from '@features/questions/question';
import { ProgressStore } from '@features/questions/progress.store';
import {
  ALL,
  MockSessionStore,
  SECONDS_LONG,
  SECONDS_SHORT,
  formatClock,
  questionWeight,
  topicKey,
} from './mock-session.store';

const cat = (id: string, n: number, seniorEvery = 0): CategoryModel => ({
  id,
  icon: '',
  title: id,
  color: '',
  bg: '',
  questions: Array.from({ length: n }, (_, i) => ({
    id: `${id}-${i + 1}`,
    text: `${id} question ${i + 1}`,
    senior: seniorEvery > 0 && (i + 1) % seniorEvery === 0,
  })),
});

const FORMS = cat('forms', 4, 2); // forms-2 and forms-4 are senior
const LLD = cat('lld-design', 2); // long-form topic: 5-minute timer

function setup(topics: CategoryModel[] = [FORMS, LLD]) {
  TestBed.configureTestingModule({ providers: [ProgressStore, MockSessionStore] });
  const store = TestBed.inject(MockSessionStore);
  store.setContext('angular', topics);
  return { store, progress: TestBed.inject(ProgressStore) };
}

/** Answers every question in the session with the given ratings, in order. */
function answer(store: MockSessionStore, ratings: ('nailed' | 'shaky' | 'blanked' | 'skipped')[]) {
  for (const r of ratings) {
    if (r !== 'skipped') store.toggleReveal();
    store.rate(r);
  }
}

describe('MockSessionStore', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe('scope', () => {
    it('restores the topic saved for the track, and drops one that no longer exists', () => {
      localStorage.setItem(topicKey('angular'), 'lld-design');
      const { store } = setup();
      expect(store.topic()).toBe('lld-design');
      expect(store.pool().map((p) => p.id)).toEqual(['lld-design-1', 'lld-design-2']);

      localStorage.setItem(topicKey('angular'), 'deleted-topic');
      store.setContext('angular', [FORMS, LLD]);
      expect(store.topic()).toBe('');
    });

    it('filters the pool by topic, level and focus', () => {
      const { store, progress } = setup();
      store.setTopic('forms');
      store.setLevel('senior');
      expect(store.pool().map((p) => p.id)).toEqual(['forms-2', 'forms-4']);

      progress.togglePrepared('forms-2');
      store.setFocus('unprepared');
      expect(store.pool().map((p) => p.id)).toEqual(['forms-4']);

      store.setFocus('starred');
      expect(store.pool()).toEqual([]);
      expect(store.scopeNarrowed()).toBe(true);

      store.resetScope();
      expect(store.pool()).toHaveLength(6);
      expect(store.scopeNarrowed()).toBe(false);
      expect(localStorage.getItem(topicKey('angular'))).toBe('');
    });
  });

  describe('session size', () => {
    it('offers only sizes smaller than the pool, plus "All" for small pools', () => {
      const { store } = setup();
      expect(store.sizeChips().map((c) => c.label)).toEqual(['5', 'All (6)']);
      store.setSize(ALL);
      expect(store.effectiveSize()).toBe(6);
      expect(store.sizeValue()).toBe(ALL);
    });

    it('never starts a huge session from a saved "All" once the pool is large', () => {
      const { store } = setup([cat('forms', 40)]);
      store.setSize(ALL);
      expect(store.sizeChips().map((c) => c.label)).toEqual(['5', '10', '20']);
      expect(store.effectiveSize()).toBe(5);
    });

    it('caps the size at the pool', () => {
      const { store } = setup([cat('forms', 3)]);
      store.setSize(10);
      expect(store.effectiveSize()).toBe(3);
    });
  });

  describe('a fixed-length session', () => {
    it('runs through the deck, updates mastery and ends in a summary', () => {
      const { store, progress } = setup([cat('forms', 3)]);
      progress.togglePrepared('forms-1');
      store.setSize(ALL);
      store.startSession();
      expect(store.phase()).toBe('question');
      expect(store.deckSize()).toBe(3);

      const asked = [store.current()!.id];
      store.toggleReveal();
      store.rate('nailed');
      asked.push(store.current()!.id);
      store.toggleReveal();
      store.rate('blanked');
      asked.push(store.current()!.id);
      store.rate('skipped');

      expect(new Set(asked).size).toBe(3); // each question once
      expect(store.phase()).toBe('summary');
      expect(progress.prepared().has(asked[0])).toBe(true);
      expect(progress.prepared().has(asked[1])).toBe(false);
      expect(progress.lastRating(asked[2])).toBeNull(); // a skip is not a rating
    });

    it('scores Nailed it as 1 and Shaky as 0.5, ignoring skips, and ranks weak topics', () => {
      const { store } = setup([cat('forms', 2), cat('routing', 2)]);
      store.setSize(ALL);
      store.startSession();
      answer(store, ['nailed', 'shaky', 'blanked', 'skipped']);
      const s = store.summary();
      expect(s.counts).toEqual({ nailed: 1, shaky: 1, blanked: 1, skipped: 1 });
      expect(s.score).toBe(50); // (1 + 0.5) / 3
      expect(s.missed).toHaveLength(3);
      expect(s.weakTopics.reduce((n, t) => n + t.missed, 0)).toBe(3);
    });

    it('retries only the missed questions, and stars the unstarred ones', () => {
      const { store, progress } = setup([cat('forms', 3)]);
      store.setSize(ALL);
      store.startSession();
      const first = store.current()!.id;
      answer(store, ['nailed', 'blanked', 'shaky']);
      const missed = store.summary().missed.map((m) => m.id);
      expect(missed).not.toContain(first);

      progress.toggleStarred(missed[0]);
      store.starMissed();
      expect(missed.every((id) => progress.starred().has(id))).toBe(true);

      store.retryMissed();
      expect(store.phase()).toBe('question');
      expect(store.deckSize()).toBe(2);
      expect(missed).toContain(store.current()!.id);
    });

    it('end() closes when nothing was answered, and shows results otherwise', () => {
      const { store } = setup();
      store.startSession();
      expect(store.end()).toBe(true);
      store.rate('skipped');
      expect(store.end()).toBe(false);
      expect(store.phase()).toBe('summary');
    });
  });

  describe('free practice', () => {
    it('never ends, and does not open a new round with the question just shown', () => {
      const { store } = setup([cat('forms', 2)]);
      store.startFree();
      for (let round = 0; round < 10; round++) {
        const before = store.current()!.id;
        store.rate('skipped');
        expect(store.phase()).toBe('question');
        if (store.position() === 1) expect(store.current()!.id).not.toBe(before);
      }
    });

    it('drops questions that leave the scope during practice', () => {
      const { store } = setup([cat('forms', 3)]);
      store.setFocus('unprepared');
      store.startFree();
      const nailed = store.current()!.id;
      store.toggleReveal();
      store.rate('nailed');
      expect(store.current()!.id).not.toBe(nailed);
      expect(store.deckSize()).toBe(2);
    });
  });

  describe('thinking timer', () => {
    it('gives 5 minutes for design and coding topics, counting down each second', () => {
      const { store } = setup([cat('lld-design', 1)]);
      store.startSession();
      expect(store.secondsTotal()).toBe(SECONDS_LONG);
      vi.advanceTimersByTime(3000);
      expect(store.secondsLeft()).toBe(SECONDS_LONG - 3);
      expect(store.clock()).toBe('4:57');
    });

    it('gives 2 minutes for other topics', () => {
      const { store } = setup([cat('forms', 1)]);
      store.startSession();
      expect(store.secondsTotal()).toBe(SECONDS_SHORT);
    });

    it('stops when the answer is revealed, and reports time up at zero', () => {
      const { store } = setup([cat('forms', 2)]);
      store.startSession();
      vi.advanceTimersByTime(5000);
      store.toggleReveal();
      vi.advanceTimersByTime(5000);
      expect(store.secondsLeft()).toBe(SECONDS_SHORT - 5);

      store.rate('shaky');
      vi.advanceTimersByTime((SECONDS_SHORT + 10) * 1000);
      expect(store.secondsLeft()).toBe(0);
      expect(store.timeUp()).toBe(true);
    });

    it('does not count down when switched off, and saves the setting', () => {
      const { store } = setup([cat('forms', 2)]);
      store.startSession();
      store.toggleTimer();
      vi.advanceTimersByTime(10_000);
      expect(store.secondsLeft()).toBe(SECONDS_SHORT);
      expect(store.timeUp()).toBe(false);
      expect(localStorage.getItem('prep_mock_timer')).toBe('false');
    });

    it('records the time spent on each question', () => {
      const { store } = setup([cat('forms', 2)]);
      store.startSession();
      vi.advanceTimersByTime(42_000);
      store.rate('skipped');
      expect(store.results()[0].seconds).toBe(42);
    });
  });

  describe('keyboard', () => {
    it('Enter starts a session from setup, unless focus is on a control', () => {
      const { store } = setup();
      expect(store.handleKey('Enter', { onControl: true })).toBe('ignored');
      expect(store.handleKey('Enter')).toBe('handled');
      expect(store.phase()).toBe('question');
    });

    it('rates with 1-3 only after revealing; Space reveals; N skips', () => {
      const { store } = setup();
      store.startSession();
      expect(store.handleKey('1')).toBe('ignored');
      expect(store.handleKey(' ')).toBe('handled');
      expect(store.revealed()).toBe(true);
      expect(store.handleKey('1')).toBe('handled');
      expect(store.results()[0].rating).toBe('nailed');
      expect(store.handleKey('n')).toBe('handled');
      expect(store.results()[1].rating).toBe('skipped');
    });

    it('ignores auto-repeat so a held key cannot rate or skip through the deck', () => {
      const { store } = setup();
      store.startSession();
      expect(store.handleKey('n', { repeat: true })).toBe('ignored');
      expect(store.results()).toHaveLength(0);
    });

    it('Esc closes when nothing was answered, and shows results otherwise', () => {
      const { store } = setup();
      expect(store.handleKey('Escape')).toBe('close');
      store.startSession();
      expect(store.handleKey('Escape')).toBe('close');
      store.startSession();
      store.rate('skipped');
      expect(store.handleKey('Escape')).toBe('handled');
      expect(store.phase()).toBe('summary');
      expect(store.handleKey('r')).toBe('handled'); // retry missed
      expect(store.phase()).toBe('question');
    });
  });

  describe('question order', () => {
    const ctx = (over: Partial<Parameters<typeof questionWeight>[1]> = {}) => ({
      prepared: new Set<string>(),
      starred: new Set<string>(),
      reviews: {},
      now: Date.now(),
      ...over,
    });

    it('weights unmastered, starred and recently missed questions higher', () => {
      expect(questionWeight('q', ctx())).toBe(4);
      expect(questionWeight('q', ctx({ prepared: new Set(['q']) }))).toBe(1);
      expect(questionWeight('q', ctx({ starred: new Set(['q']) }))).toBe(6);
      expect(questionWeight('q', ctx({ reviews: { q: { r: 'blanked', t: 0 } } }))).toBe(12);
      expect(questionWeight('q', ctx({ reviews: { q: { r: 'shaky', t: 0 } } }))).toBe(8);
    });

    it('pushes questions nailed in the last three days back', () => {
      const now = Date.now();
      const day = 24 * 60 * 60 * 1000;
      expect(questionWeight('q', ctx({ now, reviews: { q: { r: 'nailed', t: now - day } } }))).toBe(
        2,
      );
      expect(
        questionWeight('q', ctx({ now, reviews: { q: { r: 'nailed', t: now - 4 * day } } })),
      ).toBe(4);
    });

    it('puts heavier questions first in a session', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5); // equal draws: order follows weight
      const { store, progress } = setup([cat('forms', 3)]);
      progress.togglePrepared('forms-1');
      progress.togglePrepared('forms-3');
      store.setSize(ALL);
      store.startSession();
      expect(store.current()!.id).toBe('forms-2');
    });
  });

  it('formats clocks as m:ss and never shows negative time', () => {
    expect(formatClock(0)).toBe('0:00');
    expect(formatClock(65)).toBe('1:05');
    expect(formatClock(-3)).toBe('0:00');
  });
});
