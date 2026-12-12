import { TestBed } from '@angular/core/testing';
import { CategoryModel } from '@features/questions/question';
import { Question } from '@features/questions/data/question-bank';
import { ProgressStore } from '@features/questions/progress.store';
import {
  LEVEL_KEY,
  MODE_KEY,
  PRACTICE_KEY,
  QuestionsStore,
  lastViewedKey,
} from './questions.store';

const cat = (id: string, questions: CategoryModel['questions']): CategoryModel => ({
  id,
  icon: '',
  title: id,
  color: '',
  bg: '',
  questions,
});

// Angular topics (any id not in Foundations or prefixed nodejs-) and one Node.js topic
const CATEGORIES = [
  cat('forms', [
    { id: 'f1', text: 'Template-driven forms' },
    { id: 'f2', text: 'Custom form controls', senior: true },
    { id: 'f3', text: 'Reactive forms' },
  ]),
  cat('routing', [
    { id: 'r1', text: 'Route guards' },
    { id: 'r2', text: 'Lazy loading routes', senior: true },
  ]),
  cat('nodejs-streams', [{ id: 'n1', text: 'Backpressure' }]),
];

const fakeBank = {
  getCategories: () => CATEGORIES,
  find: (id: string) => {
    for (const c of CATEGORIES) {
      const question = c.questions.find((q) => q.id === id);
      if (question) return { question, cat: c };
    }
    return undefined;
  },
};

function setup() {
  TestBed.configureTestingModule({
    providers: [ProgressStore, QuestionsStore, { provide: Question, useValue: fakeBank }],
  });
  return { store: TestBed.inject(QuestionsStore), progress: TestBed.inject(ProgressStore) };
}

const ids = (store: QuestionsStore) => store.items().map((i) => i.id);

describe('QuestionsStore', () => {
  beforeEach(() => localStorage.clear());

  describe('init', () => {
    it('opens the Angular track with the first question when nothing is saved or linked', () => {
      const { store } = setup();
      store.init({ topic: null, q: null });
      expect(store.mode()).toBe('angular');
      expect(ids(store)).toEqual(['f1', 'f2', 'f3', 'r1', 'r2']);
      expect(store.active()?.id).toBe('f1');
    });

    it('follows a ?q= link into its track, and puts it in the URL', () => {
      const { store } = setup();
      expect(store.init({ topic: null, q: 'n1' })).toEqual({ unresolvedQ: null });
      expect(store.mode()).toBe('nodejs');
      expect(store.active()?.id).toBe('n1');
      expect(store.urlParams()).toEqual({ topic: undefined, q: 'n1' });
    });

    it('opens a ?topic= link with that topic selected', () => {
      const { store } = setup();
      store.init({ topic: 'routing', q: null });
      expect(store.selectedCategory()?.id).toBe('routing');
      expect(ids(store)).toEqual(['r1', 'r2']);
    });

    it('hands back an unknown ?q= value (a legacy text link) for the caller to resolve', () => {
      const { store } = setup();
      expect(store.init({ topic: null, q: 'What are route guards?' })).toEqual({
        unresolvedQ: 'What are route guards?',
      });
      expect(store.openQuestion('r1')).toBe(true);
      expect(store.active()?.id).toBe('r1');
      expect(store.openQuestion('missing')).toBe(false);
    });

    it('restores the saved track and the last question opened in it', () => {
      localStorage.setItem(MODE_KEY, 'angular');
      localStorage.setItem(
        lastViewedKey('angular'),
        JSON.stringify({ topic: 'routing', key: 'routing::r2' }),
      );
      const { store } = setup();
      store.init({ topic: null, q: null });
      expect(store.selectedCategory()?.id).toBe('routing');
      expect(store.active()?.id).toBe('r2');
    });

    it('ignores a saved last question that no longer exists', () => {
      localStorage.setItem(lastViewedKey('angular'), JSON.stringify({ key: 'forms::gone' }));
      const { store } = setup();
      store.init({ topic: null, q: null });
      expect(store.selectedKey()).toBeNull();
      expect(store.active()?.id).toBe('f1');
    });
  });

  describe('filters', () => {
    it('combines level, status and search', () => {
      const { store, progress } = setup();
      store.init({ topic: null, q: null });
      progress.togglePrepared('f1');

      store.setLevel('senior');
      expect(ids(store)).toEqual(['f2', 'r2']);
      store.setLevel('core');
      store.setStatus('unprepared');
      expect(ids(store)).toEqual(['f3', 'r1']);
      store.setSearch('ROUTE');
      expect(ids(store)).toEqual(['r1']);
    });

    it('counts each status tab within the topic, level and search, but not the status', () => {
      const { store, progress } = setup();
      store.init({ topic: null, q: null });
      progress.togglePrepared('f1');
      progress.toggleStarred('r2');
      store.setStatus('starred');
      expect(store.filterCounts()).toEqual({ all: 5, prepared: 1, starred: 1, unprepared: 4 });
      store.setSearch('forms');
      expect(store.filterCounts()).toEqual({ all: 2, prepared: 1, starred: 0, unprepared: 1 });
    });

    it('lists applied filters as chips, and clears them one by one or all at once', () => {
      const { store } = setup();
      store.init({ topic: null, q: null });
      store.setLevel('senior');
      store.setStatus('prepared');
      store.setSearch(' guards ');
      expect(store.appliedFilters()).toEqual([
        { kind: 'level', label: 'Senior' },
        { kind: 'status', label: 'Mastered' },
        { kind: 'search', label: '"guards"' },
      ]);
      store.clearFilter('status');
      expect(store.appliedFilters().map((f) => f.kind)).toEqual(['level', 'search']);
      store.clearAllFilters();
      expect(store.appliedFilters()).toEqual([]);
    });

    it('saves the level so it survives a reload', () => {
      const { store } = setup();
      store.setLevel('senior');
      expect(localStorage.getItem(LEVEL_KEY)).toBe('senior');
    });

    it('counts mastered and totals per sidebar topic at the selected level', () => {
      const { store, progress } = setup();
      store.init({ topic: null, q: null });
      progress.togglePrepared('f2');
      store.setLevel('senior');
      const topics = store.sidebarTopics().flatMap((g) => g.topics);
      expect(topics.map((t) => [t.cat.id, t.done, t.total])).toEqual([
        ['routing', 0, 1],
        ['forms', 1, 1],
      ]);
      expect(store.masteredInMode()).toBe(1);
      expect(store.totalInMode()).toBe(2);
      expect(store.levelSuffix()).toBe(' senior');
    });
  });

  describe('selection and navigation', () => {
    it('moves with go() and stops at either end', () => {
      const { store } = setup();
      store.init({ topic: 'routing', q: null });
      expect(store.go(-1)).toBeNull();
      expect(store.go(1)?.id).toBe('r2');
      expect(store.go(1)).toBeNull();
      expect(store.active()?.id).toBe('r2');
    });

    it('replaces a question that leaves the filter with the next one, not the first', () => {
      const { store } = setup();
      store.init({ topic: null, q: null });
      store.select(store.items()[2]); // f3
      store.setStatus('unprepared'); // f3 still listed, at the same position
      store.toggleActivePrepared();
      expect(ids(store)).not.toContain('f3');
      expect(store.active()?.id).toBe('r1');
    });

    it('rating Nailed it under the Unprepared filter also moves on to the next question', () => {
      const { store } = setup();
      store.init({ topic: null, q: null });
      store.select(store.items()[1]); // f2
      store.setStatus('unprepared');
      store.rate('f2', 'nailed');
      expect(store.active()?.id).toBe('f3');
    });

    it('remembers the opened question per track', () => {
      const { store } = setup();
      store.init({ topic: null, q: null });
      store.select(store.items()[3]); // r1
      expect(JSON.parse(localStorage.getItem(lastViewedKey('angular'))!)).toEqual({
        topic: null,
        key: 'routing::r1',
      });
    });

    it('switching track clears topic and search, saves the track and restores its last question', () => {
      localStorage.setItem(lastViewedKey('nodejs'), JSON.stringify({ key: 'nodejs-streams::n1' }));
      const { store } = setup();
      store.init({ topic: 'forms', q: null });
      store.setSearch('forms');
      store.switchMode('nodejs');
      expect(store.selectedCategory()).toBeNull();
      expect(store.searchFilter()).toBe('');
      expect(localStorage.getItem(MODE_KEY)).toBe('nodejs');
      expect(store.active()?.id).toBe('n1');
    });
  });

  describe('practice mode', () => {
    it('hides answers until revealed, and saves the setting', () => {
      const { store } = setup();
      store.init({ topic: null, q: null });
      expect(store.revealActive()).toBe(false); // not in practice mode
      store.togglePractice();
      expect(localStorage.getItem(PRACTICE_KEY)).toBe('1');
      expect(store.revealActive()).toBe(true);
      expect(store.revealedKey()).toBe('forms::f1');
      expect(store.revealActive()).toBe(false); // already revealed
      store.togglePractice();
      expect(store.revealedKey()).toBeNull();
    });
  });
});
