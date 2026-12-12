import { Injectable, computed, inject, signal } from '@angular/core';
import { readJson, readString, writeJson, writeString } from '@core/storage/storage';
import {
  CategoryModel,
  Level,
  QuestionModel,
  TOPIC_GROUPS,
  Track,
  isTrack,
  levelOf,
  trackOf,
} from '@features/questions/question';
import { Question } from '@features/questions/data/question-bank';
import { ProgressStore } from '@features/questions/progress.store';
import type { ReviewRating } from '@features/questions/reviews';
import { QGroup, QItem, questionKey } from './components/question-list/question-list';
import type { SidebarGroup } from './components/topic-sidebar/topic-sidebar';

/** Status tabs above the list. */
export type StatusFilter = 'all' | 'prepared' | 'starred' | 'unprepared';
export type LevelFilter = 'all' | Level;
export type FilterKind = 'level' | 'status' | 'search';

/** Last question opened in a track, saved to resume the next visit. */
interface LastViewed {
  topic: string | null;
  key: string;
}

export const MODE_KEY = 'prep_mode';
export const LEVEL_KEY = 'prep_level';
export const PRACTICE_KEY = 'prep_practice';
export const lastViewedKey = (mode: Track) => `prep_last_${mode}`;

const STATUS_LABELS: Record<Exclude<StatusFilter, 'all'>, string> = {
  prepared: 'Mastered',
  starred: 'Starred',
  unprepared: 'Unprepared',
};

function readLevel(): LevelFilter {
  const v = readString(LEVEL_KEY);
  return v === 'core' || v === 'senior' ? v : 'all';
}

/**
 * State of the Interview Q&A page: track, topic, filters, the visible list and the selected
 * question. Persists level, practice mode, track and the last question per track. DOM work
 * (scrolling, dialogs, the URL) stays in the page component.
 */
@Injectable()
export class QuestionsStore {
  private readonly progress = inject(ProgressStore);
  private readonly bank = inject(Question);

  private readonly categories = signal<CategoryModel[]>(this.bank.getCategories());

  readonly mode = signal<Track>('angular');
  readonly selectedCategory = signal<CategoryModel | null>(null);
  readonly searchFilter = signal('');
  readonly activeFilter = signal<StatusFilter>('all');
  /** Core = fundamentals; Senior = internals, trade-offs, design and production scenarios. */
  readonly levelFilter = signal<LevelFilter>(readLevel());
  /** Practice mode: answers stay hidden until revealed, for active recall. */
  readonly practice = signal(readString(PRACTICE_KEY) === '1');
  /** The question whose answer has been revealed in practice mode. */
  readonly revealedKey = signal<string | null>(null);

  /** Question the user explicitly picked; null means "first in the list". */
  readonly selectedKey = signal<string | null>(null);
  /** Last selected position, used when the selected question drops out of the filtered list. */
  private readonly anchorIndex = signal(0);

  readonly modeCategories = computed(() =>
    this.categories().filter((cat) => trackOf(cat.id) === this.mode()),
  );

  /** " core" / " senior" for count tooltips, so "4 of 12" says what it is counting. */
  readonly levelSuffix = computed(() =>
    this.levelFilter() === 'all' ? '' : ` ${this.levelFilter()}`,
  );

  readonly totalInMode = computed(() =>
    this.modeCategories().reduce((n, cat) => n + this.atLevel(cat).length, 0),
  );

  /** Mastered questions in the current track at the selected level (the set holds every track). */
  readonly masteredInMode = computed(() => {
    const prepared = this.progress.prepared();
    return this.modeCategories().reduce(
      (n, c) => n + this.atLevel(c).filter((q) => prepared.has(q.id)).length,
      0,
    );
  });

  /** Sidebar sections with each topic's mastered / total count at the selected level. */
  readonly sidebarTopics = computed<SidebarGroup[]>(() => {
    const prepared = this.progress.prepared();
    const byId = new Map(this.modeCategories().map((c) => [c.id, c]));
    const groups = TOPIC_GROUPS.filter((g) => g.track === this.mode()).map((g) => ({
      title: g.title,
      cats: g.topics.map((id) => byId.get(id)).filter((c): c is CategoryModel => !!c),
    }));
    // Any topic not yet assigned to a section still shows up, at the end
    const placed = new Set(groups.flatMap((g) => g.cats.map((c) => c.id)));
    const rest = this.modeCategories().filter((c) => !placed.has(c.id));
    const all = rest.length ? [...groups, { title: 'More', cats: rest }] : groups;
    return all.map((g) => ({
      title: g.title,
      topics: g.cats.map((cat) => {
        const qs = this.atLevel(cat);
        return { cat, total: qs.length, done: qs.filter((q) => prepared.has(q.id)).length };
      }),
    }));
  });

  /** Visible questions grouped by topic: topic, level, status and search applied. */
  readonly groups = computed<QGroup[]>(() => {
    const search = this.searchFilter().toLowerCase();
    const status = this.activeFilter();
    const level = this.levelFilter();
    const prepared = this.progress.prepared();
    const starred = this.progress.starred();
    const selected = this.selectedCategory();
    const matches = (q: QuestionModel) => {
      if (search && !q.text.toLowerCase().includes(search)) return false;
      if (level !== 'all' && levelOf(q) !== level) return false;
      if (status === 'prepared') return prepared.has(q.id);
      if (status === 'starred') return starred.has(q.id);
      if (status === 'unprepared') return !prepared.has(q.id);
      return true;
    };
    return (selected ? [selected] : this.modeCategories())
      .map((cat) => ({
        cat,
        items: cat.questions.filter(matches).map((q, i) => ({
          key: questionKey(cat.id, q.id),
          id: q.id,
          q: q.text,
          senior: !!q.senior,
          cat,
          num: i + 1,
        })),
      }))
      .filter((g) => g.items.length > 0);
  });

  readonly items = computed<QItem[]>(() => this.groups().flatMap((g) => g.items));

  readonly activeIndex = computed(() => {
    const list = this.items();
    if (!list.length) return -1;
    const key = this.selectedKey();
    const i = key ? list.findIndex((it) => it.key === key) : -1;
    return i >= 0 ? i : Math.min(this.anchorIndex(), list.length - 1);
  });

  readonly active = computed<QItem | null>(() => this.items()[this.activeIndex()] ?? null);

  /**
   * Counts for the status tabs. They cover everything the list is filtered by except the
   * status itself (topic, level and search), so each tab shows how many it would list.
   */
  readonly filterCounts = computed(() => {
    const prepared = this.progress.prepared();
    const starred = this.progress.starred();
    const search = this.searchFilter().toLowerCase();
    const selected = this.selectedCategory();
    const scope = (selected ? [selected] : this.modeCategories())
      .flatMap((c) => this.atLevel(c))
      .filter((q) => !search || q.text.toLowerCase().includes(search));
    const done = scope.filter((q) => prepared.has(q.id)).length;
    return {
      all: scope.length,
      prepared: done,
      starred: scope.filter((q) => starred.has(q.id)).length,
      unprepared: scope.length - done,
    };
  });

  /** Questions in the current topic (or track) before level, status and search filters. */
  readonly scopeTotal = computed(() => {
    const selected = this.selectedCategory();
    return selected
      ? selected.questions.length
      : this.modeCategories().reduce((n, c) => n + c.questions.length, 0);
  });

  /** Non-default filters, shown as removable chips above the list. */
  readonly appliedFilters = computed(() => {
    const list: { kind: FilterKind; label: string }[] = [];
    const level = this.levelFilter();
    if (level !== 'all')
      list.push({ kind: 'level', label: level === 'senior' ? 'Senior' : 'Core' });
    const status = this.activeFilter();
    if (status !== 'all') list.push({ kind: 'status', label: STATUS_LABELS[status] });
    const search = this.searchFilter().trim();
    if (search) list.push({ kind: 'search', label: `"${search}"` });
    return list;
  });

  /** What the URL should hold (`?topic=&q=`), so a question can be shared or survive a refresh. */
  readonly urlParams = computed(() => ({
    topic: this.selectedCategory()?.id,
    q: this.selectedKey() ? this.active()?.id : undefined,
  }));

  /**
   * Opens the page from a link (`?topic=&q=`), or else the saved track and its last question.
   * Returns the `q` value when it isn't a known id: links shared before ids existed carry the
   * question text, which the caller resolves with `openQuestion` once the legacy table loads.
   */
  init(params: { topic: string | null; q: string | null }): { unresolvedQ: string | null } {
    const topic = this.categories().find((c) => c.id === params.topic);
    const found = params.q ? this.bank.find(params.q) : undefined;
    const linked = topic ?? found?.cat;
    const savedMode = readString(MODE_KEY);
    if (linked) this.mode.set(trackOf(linked.id));
    else if (isTrack(savedMode)) this.mode.set(savedMode);

    if (topic) this.selectedCategory.set(topic);
    if (found) {
      this.selectedKey.set(questionKey(found.cat.id, found.question.id));
      return { unresolvedQ: null };
    }
    if (params.q) return { unresolvedQ: params.q };
    if (!topic) this.restoreLastViewed();
    return { unresolvedQ: null };
  }

  /** Opens a question by id in its own track (e.g. a resolved legacy link). */
  openQuestion(id: string): boolean {
    const found = this.bank.find(id);
    if (!found) return false;
    this.mode.set(trackOf(found.cat.id));
    this.selectedKey.set(questionKey(found.cat.id, found.question.id));
    this.remember();
    return true;
  }

  switchMode(mode: Track) {
    this.mode.set(mode);
    this.selectedCategory.set(null);
    this.searchFilter.set('');
    this.resetSelection();
    writeString(MODE_KEY, mode);
    this.restoreLastViewed();
  }

  selectCategory(cat: CategoryModel | null) {
    this.selectedCategory.set(cat);
    this.resetSelection();
  }

  select(item: QItem) {
    this.selectedKey.set(item.key);
    this.anchorIndex.set(
      Math.max(
        0,
        this.items().findIndex((it) => it.key === item.key),
      ),
    );
    this.remember();
  }

  /** Moves to the previous (-1) or next (+1) visible question; returns it, or null at either end. */
  go(delta: number): QItem | null {
    const i = this.activeIndex();
    const target = i < 0 ? undefined : this.items()[i + delta];
    if (!target) return null;
    this.select(target);
    return target;
  }

  setSearch(text: string) {
    this.searchFilter.set(text);
    this.anchorIndex.set(0);
  }

  setStatus(status: StatusFilter) {
    this.activeFilter.set(status);
    this.anchorIndex.set(0);
  }

  setLevel(level: LevelFilter) {
    this.levelFilter.set(level);
    writeString(LEVEL_KEY, level);
  }

  clearFilter(kind: FilterKind) {
    if (kind === 'level') this.setLevel('all');
    if (kind === 'status') this.setStatus('all');
    if (kind === 'search') this.setSearch('');
  }

  clearAllFilters() {
    this.setLevel('all');
    this.setStatus('all');
    this.setSearch('');
  }

  togglePractice() {
    this.practice.update((v) => !v);
    this.revealedKey.set(null);
    writeString(PRACTICE_KEY, this.practice() ? '1' : '0');
  }

  /** Practice mode: reveals the active answer. Returns false when there is nothing to reveal. */
  revealActive(): boolean {
    const item = this.active();
    if (!this.practice() || !item || this.revealedKey() === item.key) return false;
    this.revealedKey.set(item.key);
    return true;
  }

  /** Rates a question. If the rating moves it out of the current filter, the next one takes its place. */
  rate(id: string, rating: ReviewRating) {
    this.holdPosition();
    this.progress.rate(id, rating);
  }

  togglePrepared(id: string) {
    this.progress.togglePrepared(id);
  }

  toggleActivePrepared() {
    const item = this.active();
    if (!item) return;
    this.holdPosition();
    this.progress.togglePrepared(item.id);
  }

  toggleActiveStarred() {
    const item = this.active();
    if (!item) return;
    this.holdPosition();
    this.progress.toggleStarred(item.id);
  }

  /** Questions of a topic at the selected level; sidebar counts follow the level filter. */
  private atLevel(cat: CategoryModel): QuestionModel[] {
    const level = this.levelFilter();
    return level === 'all' ? cat.questions : cat.questions.filter((q) => levelOf(q) === level);
  }

  /** Keeps the list position, so a question leaving the filter is replaced by the next one. */
  private holdPosition() {
    this.anchorIndex.set(Math.max(0, this.activeIndex()));
  }

  private resetSelection() {
    this.selectedKey.set(null);
    this.anchorIndex.set(0);
  }

  /** Saves the opened question for this track, to resume on the next visit. */
  private remember() {
    const key = this.selectedKey();
    if (!key || this.active()?.key !== key) return;
    const saved: LastViewed = { topic: this.selectedCategory()?.id ?? null, key };
    writeJson(lastViewedKey(this.mode()), saved);
  }

  /** Re-selects the question last opened in the current track, if it still exists. */
  private restoreLastViewed() {
    const saved = readJson<Partial<LastViewed> | null>(lastViewedKey(this.mode()), null);
    const key = saved?.key;
    if (typeof key !== 'string') return;
    const sep = key.indexOf('::');
    if (sep < 0) return;
    const catId = key.slice(0, sep);
    const qId = key.slice(sep + 2);
    const cat = this.modeCategories().find((c) => c.id === catId);
    if (!cat || !cat.questions.some((q) => q.id === qId)) return;

    const topic =
      typeof saved?.topic === 'string'
        ? this.modeCategories().find((c) => c.id === saved.topic)
        : undefined;
    this.selectedCategory.set(topic ?? null);
    this.selectedKey.set(questionKey(cat.id, qId));
  }
}
