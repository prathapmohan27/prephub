import { TestBed } from '@angular/core/testing';
import { PREPARED_KEY, ProgressStore, STARRED_KEY } from './progress.store';
import { REVIEWS_KEY } from './reviews';

const stored = (key: string) => JSON.parse(localStorage.getItem(key) ?? 'null');

function setup(): ProgressStore {
  TestBed.configureTestingModule({ providers: [ProgressStore] });
  return TestBed.inject(ProgressStore);
}

describe('ProgressStore', () => {
  beforeEach(() => localStorage.clear());

  it('loads saved progress and ignores corrupt entries', () => {
    localStorage.setItem(PREPARED_KEY, JSON.stringify(['a', 7, 'b']));
    localStorage.setItem(STARRED_KEY, '{not json');
    const store = setup();
    expect([...store.prepared()]).toEqual(['a', 'b']);
    expect(store.starred().size).toBe(0);
  });

  it('toggles mastered and starred, saving each change', () => {
    const store = setup();
    store.togglePrepared('q1');
    store.toggleStarred('q2');
    expect(stored(PREPARED_KEY)).toEqual(['q1']);
    expect(stored(STARRED_KEY)).toEqual(['q2']);

    store.togglePrepared('q1');
    expect(store.prepared().has('q1')).toBe(false);
    expect(stored(PREPARED_KEY)).toEqual([]);
  });

  it('setPrepared is a no-op when the state already matches', () => {
    const store = setup();
    const before = store.prepared();
    store.setPrepared('q1', false);
    expect(store.prepared()).toBe(before);
    expect(localStorage.getItem(PREPARED_KEY)).toBeNull();
  });

  it('starAll adds without removing existing stars', () => {
    const store = setup();
    store.toggleStarred('a');
    store.starAll(['b', 'a', 'c']);
    expect([...store.starred()].sort()).toEqual(['a', 'b', 'c']);
  });

  describe('rate', () => {
    it('Nailed it masters, Blanked un-masters, Shaky leaves mastery alone', () => {
      const store = setup();
      store.rate('q', 'nailed');
      expect(store.prepared().has('q')).toBe(true);
      store.rate('q', 'shaky');
      expect(store.prepared().has('q')).toBe(true);
      store.rate('q', 'blanked');
      expect(store.prepared().has('q')).toBe(false);
      store.rate('q', 'shaky');
      expect(store.prepared().has('q')).toBe(false);
    });

    it('records the last rating with a timestamp', () => {
      const store = setup();
      store.rate('q', 'shaky');
      expect(store.lastRating('q')).toBe('shaky');
      expect(stored(REVIEWS_KEY).q).toMatchObject({ r: 'shaky', t: expect.any(Number) });
    });
  });

  describe('ratingOf keeps the shown rating consistent with mastery', () => {
    it('shows Nailed it for a mastered question rated nothing or Nailed it', () => {
      const store = setup();
      store.togglePrepared('q');
      expect(store.ratingOf('q')).toBe('nailed');
    });

    it('shows Shaky for a mastered question last rated Shaky', () => {
      const store = setup();
      store.rate('q', 'nailed');
      store.rate('q', 'shaky');
      expect(store.ratingOf('q')).toBe('shaky');
    });

    it('never shows Nailed it once a question is un-mastered by hand', () => {
      const store = setup();
      store.rate('q', 'nailed');
      store.togglePrepared('q');
      expect(store.ratingOf('q')).toBeNull();
    });
  });
});
