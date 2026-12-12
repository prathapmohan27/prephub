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
import { QItem, QuestionList } from './components/question-list/question-list';
import { QuestionReader } from './components/question-reader/question-reader';
import { TopicSidebar } from './components/topic-sidebar/topic-sidebar';
import { CategoryModel, Track } from '@features/questions/question';
import { AnswerService } from '@features/questions/answer.service';
import { ProgressStore } from '@features/questions/progress.store';
import { RATINGS } from '@features/questions/reviews';
import { legacyQuestionId } from '@core/progress/progress-migration';
import { QuestionsStore, StatusFilter } from './questions.store';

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
  // One copy of progress and page state, shared with Mock Me (a child of this page)
  providers: [ProgressStore, QuestionsStore],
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
              [mode]="store.mode()"
              [selectedId]="store.selectedCategory()?.id ?? null"
              [groups]="store.sidebarTopics()"
              [mastered]="store.masteredInMode()"
              [total]="store.totalInMode()"
              [levelSuffix]="store.levelSuffix()"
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
                [mode]="store.mode()"
                [topics]="store.modeCategories()"
                (closed)="mockOpen.set(false)"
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
              @if (store.active(); as item) {
                <app-question-reader
                  class="reader-shell"
                  [item]="item"
                  [position]="store.activeIndex() + 1"
                  [total]="store.items().length"
                  [starred]="progress.starred().has(item.id)"
                  [mode]="store.mode()"
                  [practice]="store.practice()"
                  [revealed]="store.revealedKey() === item.key"
                  [rating]="progress.ratingOf(item.id)"
                  (rate)="store.rate(item.id, $event)"
                  (reveal)="store.revealedKey.set(item.key)"
                  (togglePractice)="store.togglePractice()"
                  (prev)="go(-1)"
                  (next)="go(1)"
                  (openTopics)="drawerOpen.set(true)"
                  (toggleStarred)="store.toggleActiveStarred()"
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
                  <span class="q-topic-name">{{
                    store.selectedCategory()?.title ?? 'All topics'
                  }}</span>
                </button>
                <span class="q-count">{{ store.items().length }} questions</span>
              </div>

              <app-header
                [activeFilter]="store.activeFilter()"
                [counts]="store.filterCounts()"
                [level]="store.levelFilter()"
                [query]="store.searchFilter()"
                (levelChange)="store.setLevel($event)"
                (searchChange)="store.setSearch($event)"
                (filterChange)="onFilterChange($event)"
                (randomChallenge)="startMock()"
              />

              <!-- Which filters are on, with a way to remove each one -->
              @if (store.appliedFilters().length) {
                <div class="filter-bar" role="status">
                  <span class="filter-bar-count">
                    Showing <strong>{{ store.items().length }}</strong> of {{ store.scopeTotal() }}
                  </span>
                  @for (f of store.appliedFilters(); track f.kind) {
                    <button
                      matButton="tonal"
                      type="button"
                      data-tone="info"
                      class="filter-bar-chip chip btn-xs"
                      (click)="store.clearFilter(f.kind)"
                      [attr.aria-label]="'Remove filter: ' + f.label"
                      [title]="'Remove filter: ' + f.label"
                    >
                      {{ f.label }}
                      <i matButtonIcon iconPositionEnd class="ti ti-x"></i>
                    </button>
                  }
                  @if (store.appliedFilters().length > 1) {
                    <button
                      matButton
                      type="button"
                      data-tone="neutral"
                      class="filter-bar-clear btn-xs"
                      (click)="store.clearAllFilters()"
                    >
                      Clear all
                    </button>
                  }
                </div>
              }

              @if (store.items().length) {
                <app-question-list
                  class="q-list"
                  [groups]="store.groups()"
                  [activeKey]="store.active()?.key ?? null"
                  [searchFilter]="store.searchFilter()"
                  [preparedSet]="progress.prepared()"
                  [starredSet]="progress.starred()"
                  [showLevel]="store.levelFilter() === 'all'"
                  (selected)="select($event)"
                  (togglePrepared)="store.togglePrepared($event)"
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
  protected readonly store = inject(QuestionsStore);
  protected readonly progress = inject(ProgressStore);

  mockOpen = signal(false);
  // Queried by template ref (not class) so MockInterview stays out of this chunk (@defer)
  private mockCard = viewChild<MockInterview>('mockCard');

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
      const queryParams = this.store.urlParams();
      if (!this.urlReady()) return;
      const tree = this.router.createUrlTree(['/questions'], { queryParams });
      // Keep the router's history state (navigationId) so its scroll restoration still works
      this.location.replaceState(this.router.serializeUrl(tree), '', this.location.getState());
    });

    // Start loading the neighbours' answers so prev/next feels instant
    effect(() => {
      const list = this.store.items();
      const i = this.store.activeIndex();
      for (const n of [list[i + 1], list[i - 1]]) {
        if (n) this.answerService.prefetch(n.cat.id);
      }
    });
  }

  ngOnInit() {
    const params = this.route.snapshot.queryParamMap;
    const { unresolvedQ } = this.store.init({ topic: params.get('topic'), q: params.get('q') });
    if (unresolvedQ) this.openLegacyLink(unresolvedQ);
    this.urlReady.set(true);
    this.afterRender(false);
  }

  /** Resolves an old `?q=<question text>` link to its question, then opens it. */
  private async openLegacyLink(text: string) {
    const id = await legacyQuestionId(text);
    if (id && this.store.openQuestion(id)) this.afterRender(false);
  }

  switchMode(mode: Track) {
    this.store.switchMode(mode);
    this.mockOpen.set(false);
    this.afterRender(false);
  }

  onFilterChange(filter: string) {
    this.store.setStatus(filter as StatusFilter);
  }

  /** Picking a question brings its answer into view. */
  select(item: QItem) {
    this.store.select(item);
    this.afterRender();
  }

  go(delta: number) {
    if (this.store.go(delta)) this.afterRender();
  }

  /** Mock Me covers the page; the drawer gets out of its way. */
  startMock() {
    this.drawerOpen.set(false);
    this.mockOpen.set(true);
  }

  /** Picking a topic in the drawer closes it; its questions show in the panel. */
  pickTopic(cat: CategoryModel | null) {
    this.store.selectCategory(cat);
    this.drawerOpen.set(false);
  }

  openShortcuts() {
    // MatDialog moves focus into the dialog and restores it on close
    this.shortcutsOpen.set(true);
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
      this.store.togglePractice();
      e.preventDefault();
      return;
    }
    const active = this.store.active();
    if (!active) return;

    const rating = RATINGS.find((r) => r.key === e.key);
    if (rating) {
      this.store.rate(active.id, rating.value);
      e.preventDefault();
      return;
    }

    switch (e.key) {
      case ' ':
        // Practice mode: Space reveals the hidden answer; otherwise let the page scroll
        if (!this.store.revealActive()) return;
        break;
      case 'j':
      case 'ArrowRight':
        this.go(1);
        break;
      case 'k':
      case 'ArrowLeft':
        this.go(-1);
        break;
      case 'm':
        this.store.toggleActivePrepared();
        break;
      case 's':
        this.store.toggleActiveStarred();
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

  private afterRender(scrollPage = true) {
    afterNextRender(() => this.revealActive(scrollPage), { injector: this.injector });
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
}

/** A pixel length from a CSS custom property on :root (e.g. --nav-h: 60px). */
function cssPx(name: string, fallback: number): number {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}
