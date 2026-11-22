import {
  Component,
  ElementRef,
  Injector,
  OnInit,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import {
  MatDialog,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Header } from './components/header/header';
import { MockInterview } from './components/mock-interview/mock-interview';
import { QGroup, QItem, QuestionList, questionKey } from './components/question-list/question-list';
import { QuestionReader } from './components/question-reader/question-reader';
import { SidebarGroup, TopicSidebar } from './components/topic-sidebar/topic-sidebar';
import {
  CategoryModel,
  QuestionModel,
  Level,
  TOPIC_GROUPS,
  Track,
  isTrack,
  levelOf,
  trackOf,
} from '@features/questions/question';
import { Question } from '@features/questions/data/question-bank';
import { AnswerService } from '@features/questions/answer.service';
import { legacyQuestionId } from '@core/progress/progress-migration';
import {
  RATINGS,
  Review,
  ReviewRating,
  readReviews,
  recordReview,
} from '@features/questions/reviews';
import {
  readJson,
  readString,
  readStringList,
  writeJson,
  writeString,
} from '@core/storage/storage';

type AppMode = Track;

/** Last question opened in a mode, saved to resume the next visit. */
interface LastViewed {
  topic: string | null;
  key: string;
}

const lastViewedKey = (mode: AppMode) => `prep_last_${mode}`;

function readFlag(key: string, fallback: boolean): boolean {
  const v = readString(key);
  return v === null ? fallback : v === '1';
}

function readLevel(): 'all' | Level {
  const v = readString('prep_level');
  return v === 'core' || v === 'senior' ? v : 'all';
}

const writeFlag = (key: string, value: boolean) => writeString(key, value ? '1' : '0');

/** Below this width the list and reader share one pane (see questions.css). */

@Component({
  selector: 'app-questions',
  imports: [
    Header,
    QuestionList,
    QuestionReader,
    MockInterview,
    TopicSidebar,
    MatButton,
    MatIconButton,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatDialogContent,
    MatDialogTitle,
    MatProgressSpinner,
  ],
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
  template: `
    <div class="page-shell">
      <div class="radial-glow radial-glow-overlay"></div>

      <mat-sidenav-container class="q-container" [hasBackdrop]="true">
        <!-- Topics: open over the page on demand -->
        <mat-sidenav
          class="q-drawer"
          mode="over"
          aria-label="Topics"
          [fixedInViewport]="true"
          [fixedTopGap]="navHeight"
          [fixedBottomGap]="drawerBottomGap()"
          [(opened)]="drawerOpen"
        >
          <div class="drawer-layout">
            <div class="drawer-head">
              <h2 class="drawer-title">Topics</h2>
              <button
                matIconButton
                type="button"
                data-tone="neutral"
                aria-label="Close topics"
                title="Close (Esc)"
                (click)="drawerOpen.set(false)"
              >
                <i class="ti ti-x"></i>
              </button>
            </div>
            <app-topic-sidebar
              [mode]="mode()"
              [selectedId]="selectedCategory()?.id ?? null"
              [groups]="sidebarTopics()"
              [mastered]="masteredInMode()"
              [total]="totalDatabaseQuestions()"
              [levelSuffix]="levelSuffix()"
              (modeChange)="switchMode($event)"
              (categorySelect)="pickTopic($event)"
            />
          </div>
        </mat-sidenav>

        <mat-sidenav-content class="q-content">
          <!-- Mock Me -->
          @if (mockOpen()) {
            <!-- Mock Me is its own chunk, fetched the first time it's opened -->
            @defer (on immediate) {
              <app-mock-interview
                #mockCard
                [prepared]="preparedSet()"
                [starred]="starredSet()"
                [mode]="mode()"
                [topics]="modeCategories()"
                (preparedChange)="setPrepared($event.id, $event.prepared)"
                (starQuestions)="starAll($event)"
                (closed)="closeMock()"
              />
            } @loading (after 150ms; minimum 300ms) {
              <div class="defer-loading" aria-live="polite">
                <mat-progress-spinner
                  mode="indeterminate"
                  class="inline-spinner"
                  [diameter]="16"
                  [strokeWidth]="2"
                />
                Loading Mock Me…
              </div>
            }
          }

          <div class="q-split">
            <!-- Answer reader -->
            <div class="q-main">
              @if (active(); as item) {
                <app-question-reader
                  class="reader-shell"
                  [item]="item"
                  [position]="activeIndex() + 1"
                  [total]="items().length"
                  [starred]="starredSet().has(item.id)"
                  [mode]="mode()"
                  [practice]="practice()"
                  [revealed]="revealedKey() === item.key"
                  [rating]="ratingOf(item.id)"
                  (rate)="rate(item.id, $event)"
                  (reveal)="revealedKey.set(item.key)"
                  (togglePractice)="togglePractice()"
                  (prev)="go(-1)"
                  (next)="go(1)"
                  (openTopics)="drawerOpen.set(true)"
                  (toggleStarred)="toggleActiveStarred()"
                  (showShortcuts)="openShortcuts()"
                />
              } @else {
                <div class="glass-panel empty-state-panel reader-shell">
                  <div class="empty-state-icon">
                    <i class="ti ti-search-off"></i>
                  </div>
                  <p class="empty-headline">No questions match your current filters</p>
                  <p class="empty-sub">
                    Remove a filter in the question panel, or pick another topic.
                  </p>
                  <button matButton="filled" type="button" (click)="drawerOpen.set(true)">
                    <i matButtonIcon class="ti ti-layout-sidebar-left-expand"></i>
                    Choose a topic
                  </button>
                </div>
              }
            </div>

            <!-- Questions: search, filters, Mock Me and the list, always at hand -->
            <section class="q-panel" aria-label="Questions">
              <div class="q-panel-head">
                <button
                  matButton="tonal"
                  type="button"
                  data-tone="neutral"
                  class="q-topic-btn"
                  title="Choose a topic (F)"
                  (click)="drawerOpen.set(true)"
                >
                  <i matButtonIcon class="ti ti-layout-sidebar-left-expand"></i>
                  <span class="q-topic-name">{{ selectedCategory()?.title ?? 'All topics' }}</span>
                </button>
                <span class="q-count">{{ items().length }} questions</span>
              </div>

              <app-header
                [activeFilter]="activeFilter()"
                [counts]="filterCounts()"
                [level]="levelFilter()"
                [query]="searchFilter()"
                (levelChange)="setLevel($event)"
                (searchChange)="onSearch($event)"
                (filterChange)="onFilterChange($event)"
                (randomChallenge)="startMock()"
              />

              <!-- Which filters are on, with a way to remove each one -->
              @if (appliedFilters().length) {
                <div class="filter-bar" role="status">
                  <span class="filter-bar-count">
                    Showing <strong>{{ items().length }}</strong> of {{ scopeTotal() }}
                  </span>
                  @for (f of appliedFilters(); track f.kind) {
                    <button
                      matButton="tonal"
                      type="button"
                      data-tone="info"
                      class="filter-bar-chip chip btn-xs"
                      (click)="clearFilter(f.kind)"
                      [attr.aria-label]="'Remove filter: ' + f.label"
                      [title]="'Remove filter: ' + f.label"
                    >
                      {{ f.label }}
                      <i matButtonIcon iconPositionEnd class="ti ti-x"></i>
                    </button>
                  }
                  @if (appliedFilters().length > 1) {
                    <button
                      matButton
                      type="button"
                      data-tone="neutral"
                      class="filter-bar-clear btn-xs"
                      (click)="clearAllFilters()"
                    >
                      Clear all
                    </button>
                  }
                </div>
              }

              @if (items().length) {
                <app-question-list
                  class="q-list"
                  [groups]="groups()"
                  [activeKey]="active()?.key ?? null"
                  [searchFilter]="searchFilter()"
                  [preparedSet]="preparedSet()"
                  [starredSet]="starredSet()"
                  [showLevel]="levelFilter() === 'all'"
                  (selected)="select($event)"
                  (togglePrepared)="togglePrepared($event)"
                />
              } @else {
                <p class="q-empty">
                  <i class="ti ti-search-off"></i>
                  No questions match. Remove a filter or pick another topic.
                </p>
              }
            </section>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>

      <ng-template #shortcutsTpl>
        <h2 mat-dialog-title>Keyboard shortcuts</h2>
        <mat-dialog-content>
          <dl class="kbd-list">
            @for (s of shortcuts; track s.label) {
              <div class="kbd-row">
                <dt>
                  @for (k of s.keys; track k) {
                    <kbd>{{ k }}</kbd>
                  }
                </dt>
                <dd>{{ s.label }}</dd>
              </div>
            }
          </dl>
        </mat-dialog-content>
      </ng-template>
    </div>
  `,
  styleUrl: './questions.css',
})
export class Questions implements OnInit {
  categories = signal<CategoryModel[]>([]);
  searchFilter = signal<string>('');

  preparedSet = signal<Set<string>>(new Set());
  starredSet = signal<Set<string>>(new Set());

  activeFilter = signal<string>('all');
  selectedCategory = signal<CategoryModel | null>(null);
  mode = signal<AppMode>('angular');
  /** Core = fundamentals; Senior = internals, trade-offs, design and production scenarios. */
  levelFilter = signal<'all' | Level>(readLevel());

  /** Practice mode: answers stay hidden until revealed, for active recall. */
  practice = signal(readFlag('prep_practice', false));
  /** The question whose answer has been revealed in practice mode. */
  revealedKey = signal<string | null>(null);

  /** Last self-rating per question (shared with Mock Me). */
  reviews = signal<Record<string, Review>>(readReviews());

  mockOpen = signal(false);
  // Queried by template ref (not class) so MockInterview stays out of this chunk (@defer)
  private mockCard = viewChild<MockInterview>('mockCard');

  /** Question the user explicitly picked; null means "first in the list". */
  selectedKey = signal<string | null>(null);
  /** Last selected position, used when the selected question drops out of the filtered list. */
  private anchorIndex = signal(0);
  /** Topics drawer: closed by default, opened on demand. */
  drawerOpen = signal(false);
  /** The drawer sits below the fixed nav bar, and above the mobile tab bar on phones. */
  protected readonly navHeight = cssPx('--nav-h', 60);
  private readonly phone = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width: 640px)')
      .pipe(map((r) => r.matches)),
    { initialValue: false },
  );
  protected readonly drawerBottomGap = computed(() => (this.phone() ? cssPx('--tabbar-h', 60) : 0));
  private urlReady = signal(false);
  shortcutsOpen = signal(false);
  private readonly dialog = inject(MatDialog);
  private readonly shortcutsTpl = viewChild.required<TemplateRef<unknown>>('shortcutsTpl');
  private shortcutsRef?: MatDialogRef<unknown>;

  readonly shortcuts = [
    { keys: ['J', '→'], label: 'Next question' },
    { keys: ['K', '←'], label: 'Previous question' },
    { keys: ['1', '2', '3'], label: 'Rate: Nailed it / Shaky / Blanked' },
    { keys: ['M'], label: 'Mark as mastered / unprepared' },
    { keys: ['S'], label: 'Star / unstar' },
    { keys: ['/'], label: 'Search questions' },
    { keys: ['F'], label: 'Open / close topics' },
    { keys: ['P'], label: 'Practice mode: hide answers until revealed' },
    { keys: ['Space'], label: 'Practice mode: reveal the answer' },
    { keys: ['Esc'], label: 'Close topics' },
    { keys: ['?'], label: 'Show this help' },
    { keys: ['Enter'], label: 'Mock Me: start session' },
    { keys: ['Space'], label: 'Mock Me: reveal / hide answer' },
    { keys: ['1', '2', '3'], label: 'Mock Me: rate Nailed it / Shaky / Blanked' },
    { keys: ['N'], label: 'Mock Me: skip question' },
    { keys: ['T'], label: 'Mock Me: timer on / off' },
    { keys: ['R'], label: 'Mock Me: retry missed (on results)' },
    { keys: ['Esc'], label: 'Mock Me: end session / close' },
  ];

  private questionService: Question = inject(Question);
  private answerService = inject(AnswerService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private injector = inject(Injector);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    // Shortcuts dialog follows shortcutsOpen; closing it any way (Esc, backdrop) resets the flag
    effect(() => {
      const open = this.shortcutsOpen();
      if (open && !this.shortcutsRef) {
        const ref = this.dialog.open(this.shortcutsTpl(), {
          width: '400px',
          maxWidth: 'calc(100vw - 32px)',
        });
        this.shortcutsRef = ref;
        ref.afterClosed().subscribe(() => {
          this.shortcutsRef = undefined;
          this.shortcutsOpen.set(false);
        });
      } else if (!open && this.shortcutsRef) {
        this.shortcutsRef.close();
      }
    });

    // Keep ?topic=&q= in the URL so a question can be shared or survive a refresh
    effect(() => {
      const topic = this.selectedCategory()?.id;
      const q = this.selectedKey() ? this.active()?.id : undefined;
      if (!this.urlReady()) return;
      const tree = this.router.createUrlTree(['/questions'], { queryParams: { topic, q } });
      // Keep the router's history state (navigationId) so its scroll restoration still works
      this.location.replaceState(this.router.serializeUrl(tree), '', this.location.getState());
    });

    effect(() => writeFlag('prep_practice', this.practice()));

    // Remember the last opened question per mode, to resume on the next visit
    effect(() => {
      const key = this.selectedKey();
      if (!key || this.active()?.key !== key) return;
      const saved: LastViewed = { topic: this.selectedCategory()?.id ?? null, key };
      writeJson(lastViewedKey(this.mode()), saved);
    });

    // Start loading the neighbours' answers so prev/next feels instant
    effect(() => {
      const list = this.items();
      const i = this.activeIndex();
      for (const n of [list[i + 1], list[i - 1]]) {
        if (n) this.answerService.prefetch(n.cat.id);
      }
    });
  }

  modeCategories = computed(() => {
    const m = this.mode();
    return this.categories().filter((cat) => trackOf(cat.id) === m);
  });

  /** Questions of a topic at the selected level; sidebar counts follow the level filter. */
  private atLevel(cat: CategoryModel): QuestionModel[] {
    const level = this.levelFilter();
    return level === 'all' ? cat.questions : cat.questions.filter((q) => levelOf(q) === level);
  }

  /** " core" / " senior" for count tooltips, so "4 of 12" says what it is counting. */
  levelSuffix = computed(() => (this.levelFilter() === 'all' ? '' : ` ${this.levelFilter()}`));

  totalDatabaseQuestions = computed(() =>
    this.modeCategories().reduce((acc, cat) => acc + this.atLevel(cat).length, 0),
  );

  /** Topics of the current track, in their sidebar sections. */
  sidebarGroups = computed(() => {
    const byId = new Map(this.modeCategories().map((c) => [c.id, c]));
    const groups = TOPIC_GROUPS.filter((g) => g.track === this.mode()).map((g) => ({
      title: g.title,
      cats: g.topics.map((id) => byId.get(id)).filter((c): c is CategoryModel => !!c),
    }));
    // Any topic not yet assigned to a section still shows up, at the end
    const placed = new Set(groups.flatMap((g) => g.cats.map((c) => c.id)));
    const rest = this.modeCategories().filter((c) => !placed.has(c.id));
    return rest.length ? [...groups, { title: 'More', cats: rest }] : groups;
  });

  /** Sidebar sections with each topic's mastered / total count at the selected level. */
  sidebarTopics = computed<SidebarGroup[]>(() => {
    const prepared = this.preparedSet();
    return this.sidebarGroups().map((g) => ({
      title: g.title,
      topics: g.cats.map((cat) => {
        const qs = this.atLevel(cat);
        return { cat, total: qs.length, done: qs.filter((q) => prepared.has(q.id)).length };
      }),
    }));
  });

  visibleCategories = computed(() => {
    const filter = this.searchFilter().toLowerCase();
    const activeF = this.activeFilter();
    const level = this.levelFilter();
    const selectedCat = this.selectedCategory();
    const targetCats = selectedCat ? [selectedCat] : this.modeCategories();

    return targetCats
      .map((cat) => ({
        ...cat,
        questions: cat.questions.filter((q) => {
          if (filter && !q.text.toLowerCase().includes(filter)) return false;
          if (level !== 'all' && levelOf(q) !== level) return false;
          if (activeF === 'prepared') return this.preparedSet().has(q.id);
          if (activeF === 'starred') return this.starredSet().has(q.id);
          if (activeF === 'unprepared') return !this.preparedSet().has(q.id);
          return true;
        }),
      }))
      .filter((cat) => cat.questions.length > 0);
  });

  /** Visible questions grouped by topic, pointing at the original (unfiltered) category. */
  groups = computed<QGroup[]>(() => {
    const byId = new Map(this.modeCategories().map((c) => [c.id, c]));
    return this.visibleCategories().map((vc) => {
      const cat = byId.get(vc.id) ?? vc;
      return {
        cat,
        items: vc.questions.map((q, i) => ({
          key: questionKey(cat.id, q.id),
          id: q.id,
          q: q.text,
          senior: !!q.senior,
          cat,
          num: i + 1,
        })),
      };
    });
  });

  items = computed<QItem[]>(() => this.groups().flatMap((g) => g.items));

  activeIndex = computed(() => {
    const list = this.items();
    if (!list.length) return -1;
    const key = this.selectedKey();
    const i = key ? list.findIndex((it) => it.key === key) : -1;
    return i >= 0 ? i : Math.min(this.anchorIndex(), list.length - 1);
  });

  active = computed<QItem | null>(() => this.items()[this.activeIndex()] ?? null);

  /** Mastered / starred counts for the current track (the sets hold both tracks). */
  masteredInMode = computed(() => {
    const prepared = this.preparedSet();
    return this.modeCategories().reduce(
      (n, c) => n + this.atLevel(c).filter((q) => prepared.has(q.id)).length,
      0,
    );
  });

  /**
   * Counts for the status tabs. They cover everything the list is filtered by except the
   * status itself (topic, level and search), so each tab shows how many it would list.
   */
  filterCounts = computed(() => {
    const prepared = this.preparedSet();
    const starred = this.starredSet();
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

  /**
   * The rating shown in the reader, kept consistent with the mastered flag: mastered shows
   * "Nailed it" (or "Shaky" if rated so since), and an un-mastered question never shows "Nailed it".
   */
  ratingOf(id: string): ReviewRating | null {
    const r = this.reviews()[id]?.r ?? null;
    if (this.preparedSet().has(id)) return r === 'shaky' ? 'shaky' : 'nailed';
    return r === 'nailed' ? null : r;
  }

  /** Same rules as Mock Me: Nailed it masters, Blanked un-masters, Shaky leaves it as it is. */
  rate(id: string, rating: ReviewRating) {
    this.reviews.set(recordReview(id, rating));
    this.anchorIndex.set(this.activeIndex());
    if (rating === 'nailed') this.setPrepared(id, true);
    if (rating === 'blanked') this.setPrepared(id, false);
  }

  /** Questions in the current topic (or track) before level, status and search filters. */
  scopeTotal = computed(() => {
    const selected = this.selectedCategory();
    return selected
      ? selected.questions.length
      : this.modeCategories().reduce((n, c) => n + c.questions.length, 0);
  });

  /** Non-default filters, shown as removable chips above the list. */
  appliedFilters = computed(() => {
    const list: { kind: 'level' | 'status' | 'search'; label: string }[] = [];
    const level = this.levelFilter();
    if (level !== 'all')
      list.push({ kind: 'level', label: level === 'senior' ? 'Senior' : 'Core' });
    const status = this.activeFilter();
    if (status !== 'all') {
      const names: Record<string, string> = {
        prepared: 'Mastered',
        starred: 'Starred',
        unprepared: 'Unprepared',
      };
      list.push({ kind: 'status', label: names[status] ?? status });
    }
    const search = this.searchFilter().trim();
    if (search) list.push({ kind: 'search', label: `"${search}"` });
    return list;
  });

  clearFilter(kind: 'level' | 'status' | 'search') {
    if (kind === 'level') this.setLevel('all');
    if (kind === 'status') this.onFilterChange('all');
    if (kind === 'search') this.onSearch('');
  }

  clearAllFilters() {
    this.setLevel('all');
    this.onFilterChange('all');
    this.onSearch('');
  }

  closeMock() {
    this.mockOpen.set(false);
    this.reviews.set(readReviews()); // Mock Me may have added ratings
  }

  togglePractice() {
    this.practice.update((v) => !v);
    this.revealedKey.set(null);
  }

  ngOnInit() {
    const all = this.questionService.getCategories();
    this.categories.set(all);
    this.loadState();

    const params = this.route.snapshot.queryParamMap;
    const topic = all.find((c) => c.id === params.get('topic'));
    const rawQ = params.get('q');
    const found = rawQ ? this.questionService.find(rawQ) : undefined;
    const q = found?.question.id ?? null;
    const qCat = found?.cat;

    const linked = topic ?? qCat;
    const savedMode = readString('prep_mode');
    if (linked) {
      this.mode.set(trackOf(linked.id));
    } else if (isTrack(savedMode)) {
      this.mode.set(savedMode);
    }
    if (topic) this.selectedCategory.set(topic);
    if (q && qCat) {
      this.selectedKey.set(questionKey(qCat.id, q));
    } else if (rawQ) {
      // Links shared before ids existed carry the question text
      this.openLegacyLink(rawQ);
    } else if (!topic) {
      this.restoreLastViewed();
    }
    this.urlReady.set(true);
    afterNextRender(() => this.revealActive(false), { injector: this.injector });
  }

  /** Resolves an old `?q=<question text>` link to its question, then opens it. */
  private async openLegacyLink(text: string) {
    const id = await legacyQuestionId(text);
    const found = id ? this.questionService.find(id) : undefined;
    if (!found) return;
    this.mode.set(trackOf(found.cat.id));
    this.selectedKey.set(questionKey(found.cat.id, found.question.id));
    afterNextRender(() => this.revealActive(false), { injector: this.injector });
  }

  /** Re-selects the question the user last opened in the current mode. */
  private restoreLastViewed() {
    const saved = readJson<Partial<LastViewed> | null>(lastViewedKey(this.mode()), null);
    const key = saved?.key;
    if (typeof key !== 'string') return;
    const sep = key.indexOf('::');
    const catId = key.slice(0, sep);
    const cat = this.modeCategories().find((c) => c.id === catId);
    const q = key.slice(sep + 2);
    if (!cat || !cat.questions.some((it) => it.id === q)) return;

    const topic =
      typeof saved?.topic === 'string'
        ? this.modeCategories().find((c) => c.id === saved?.topic)
        : null;
    this.selectedCategory.set(topic ?? null);
    this.selectedKey.set(questionKey(cat.id, q));
  }

  switchMode(m: AppMode) {
    this.mode.set(m);
    this.selectedCategory.set(null);
    this.searchFilter.set('');
    this.resetSelection();
    this.mockOpen.set(false);
    writeString('prep_mode', m);
    this.restoreLastViewed();
    afterNextRender(() => this.revealActive(false), { injector: this.injector });
  }

  onSearch(filter: string) {
    this.searchFilter.set(filter);
    this.anchorIndex.set(0);
  }
  onFilterChange(filter: string) {
    this.activeFilter.set(filter);
    this.anchorIndex.set(0);
  }
  selectCategory(cat: CategoryModel | null) {
    this.selectedCategory.set(cat);
    this.resetSelection();
  }

  private resetSelection() {
    this.selectedKey.set(null);
    this.anchorIndex.set(0);
  }

  /** Picking a question brings its answer into view. */
  select(item: QItem) {
    this.selectedKey.set(item.key);
    this.anchorIndex.set(this.items().indexOf(item));
    afterNextRender(() => this.revealActive(), { injector: this.injector });
  }

  /** Mock Me covers the page; the drawer gets out of its way. */
  startMock() {
    this.drawerOpen.set(false);
    this.mockOpen.set(true);
  }

  /** Picking a topic in the drawer closes it; its questions show in the panel. */
  pickTopic(cat: CategoryModel | null) {
    this.selectCategory(cat);
    this.drawerOpen.set(false);
  }

  openShortcuts() {
    // MatDialog moves focus into the dialog and restores it on close
    this.shortcutsOpen.set(true);
  }

  /** Moves to the previous (-1) or next (+1) question in the visible list. */
  go(delta: number) {
    const list = this.items();
    const i = this.activeIndex();
    const target = list[i + delta];
    if (i < 0 || !target) return;
    this.select(target);
  }

  toggleActivePrepared() {
    const item = this.active();
    if (!item) return;
    // If the filter hides it now (e.g. "Unprepared"), the next question takes its place
    this.anchorIndex.set(this.activeIndex());
    this.togglePrepared(item.id);
  }

  toggleActiveStarred() {
    const item = this.active();
    if (!item) return;
    this.anchorIndex.set(this.activeIndex());
    this.toggleStarred(item.id);
  }

  /** Keyboard shortcuts — the full list is in `shortcuts` and the "?" dialog. */
  onKeydown(e: KeyboardEvent) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    // Esc must close Mock Me even while focus is in one of its inputs (topic select, timer switch)
    if (this.mockOpen() && e.key === 'Escape') {
      if (this.mockCard()?.handleKey(e)) e.preventDefault();
      return;
    }
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;

    if (this.shortcutsOpen()) {
      if (e.key === 'Escape' || e.key === '?') {
        this.shortcutsOpen.set(false);
        e.preventDefault();
      }
      return;
    }
    // Mock Me covers the page: its keys only, nothing reaches the hidden list
    if (this.mockOpen()) {
      if (this.mockCard()?.handleKey(e)) e.preventDefault();
      return;
    }
    if (e.key === '?') {
      this.openShortcuts();
      e.preventDefault();
      return;
    }
    if (e.key === '/') {
      const search = this.host.nativeElement.querySelector<HTMLInputElement>('.search-input');
      search?.focus();
      search?.select();
      e.preventDefault();
      return;
    }
    if (e.key === 'f') {
      this.drawerOpen.update((v) => !v);
      e.preventDefault();
      return;
    }
    if (e.key === 'p') {
      this.togglePractice();
      e.preventDefault();
      return;
    }
    if (!this.active()) return;

    const rating = RATINGS.find((r) => r.key === e.key);
    if (rating) {
      this.rate(this.active()!.id, rating.value);
      e.preventDefault();
      return;
    }

    switch (e.key) {
      case ' ': {
        // Practice mode: Space reveals the hidden answer; otherwise let the page scroll
        const item = this.active();
        if (!this.practice() || !item || this.revealedKey() === item.key) return;
        this.revealedKey.set(item.key);
        break;
      }
      case 'j':
      case 'ArrowRight':
        this.go(1);
        break;
      case 'k':
      case 'ArrowLeft':
        this.go(-1);
        break;
      case 'm':
        this.toggleActivePrepared();
        break;
      case 's':
        this.toggleActiveStarred();
        break;
      case 'Escape':
        if (!this.drawerOpen()) return;
        this.drawerOpen.set(false);
        break;
      default:
        return;
    }
    e.preventDefault();
  }

  /** Keeps the active row visible in the list and brings the reader's top into view. */
  private revealActive(scrollPage = true) {
    const root = this.host.nativeElement;

    // Keep the current question visible in the panel's list (its own scroller, never the page)
    const row = root.querySelector<HTMLElement>('.ql-row--active');
    const list = root.querySelector<HTMLElement>('.q-list');
    if (row && list) {
      const r = row.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      if (r.top < l.top + 44) list.scrollTop -= l.top + 44 - r.top;
      else if (r.bottom > l.bottom) list.scrollTop += r.bottom - l.bottom + 8;
    }

    // Bring the top of the answer into view when it's above the viewport
    const reader = root.querySelector<HTMLElement>('.reader-shell');
    if (!scrollPage || !reader) return;
    const top = reader.getBoundingClientRect().top;
    const offset = this.navHeight + 16;
    if (top < offset) window.scrollTo({ top: window.scrollY + top - offset });
  }

  private loadState() {
    // Question ids (saved text from older versions is converted at startup)
    this.preparedSet.set(new Set(readStringList('prep_prepared')));
    this.starredSet.set(new Set(readStringList('prep_starred')));
  }

  togglePrepared(id: string) {
    const updated = new Set(this.preparedSet());
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    this.preparedSet.set(updated);
    writeJson('prep_prepared', [...updated]);
  }

  toggleStarred(id: string) {
    const updated = new Set(this.starredSet());
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    this.starredSet.set(updated);
    writeJson('prep_starred', [...updated]);
  }

  setLevel(level: 'all' | Level) {
    this.levelFilter.set(level);
    writeString('prep_level', level);
  }

  setPrepared(id: string, prepared: boolean) {
    if (this.preparedSet().has(id) !== prepared) this.togglePrepared(id);
  }

  starAll(ids: string[]) {
    const updated = new Set(this.starredSet());
    ids.forEach((id) => updated.add(id));
    this.starredSet.set(updated);
    writeJson('prep_starred', [...updated]);
  }
}

/** A pixel length from a CSS custom property on :root (e.g. --nav-h: 60px). */
function cssPx(name: string, fallback: number): number {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}
