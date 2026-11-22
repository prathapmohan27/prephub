import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';
import { CategoryModel, TRACKS, Track } from '@features/questions/question';

/** A topic in the sidebar with its mastered count at the selected level. */
export interface SidebarTopic {
  cat: CategoryModel;
  done: number;
  total: number;
}

/** A titled section of topics. */
export interface SidebarGroup {
  title: string;
  topics: SidebarTopic[];
}

/**
 * Content of the Q&A topics drawer: track switch, "All Topics" with overall progress, and the
 * topic list in sections.
 * Presentational only: the page owns the state and counts.
 */
@Component({
  selector: 'app-topic-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatProgressBar],
  host: {
    class: 'sidebar',
  },
  template: `
    <div class="sidebar-panel">
      <div class="mode-pill" role="group" aria-label="Interview track">
        @for (t of tracks; track t.id) {
          <button
            type="button"
            (click)="modeChange.emit(t.id)"
            [class]="'btn-mode-tab btn-mode-tab--' + t.id"
            [class.btn-mode-tab--active]="mode() === t.id"
            [attr.aria-pressed]="mode() === t.id"
            [title]="
              t.id === 'foundations' ? 'Foundations: JavaScript, TypeScript & the web' : t.label
            "
          >
            {{ t.label }}
          </button>
        }
      </div>

      <!-- All Topics -->
      <button
        type="button"
        (click)="categorySelect.emit(null)"
        class="btn-tab"
        [class.btn-tab--active]="selectedId() === null"
        title="All Topics"
      >
        <span class="flex-row-center gap-2">
          <span class="icon-box icon-box-default">
            <i class="ti ti-apps"></i>
          </span>
          <span class="tab-text">All Topics</span>
        </span>
        <span
          class="badge badge-s cat-badge"
          [title]="mastered() + ' of ' + total() + levelSuffix() + ' mastered'"
          >{{ mastered() }}/{{ total() }}</span
        >
      </button>
      <mat-progress-bar
        mode="determinate"
        class="overall-progress progress-xs"
        aria-label="Mastered"
        [value]="(mastered() / (total() || 1)) * 100"
      />

      <div class="divider-hz"></div>

      <!-- Category list, in sections -->
      <div class="sidebar-list">
        @for (group of groups(); track group.title) {
          <p class="sidebar-group" [title]="group.title">
            <span class="sidebar-group-text">{{ group.title }}</span>
          </p>
          @for (t of group.topics; track t.cat.id) {
            <button
              type="button"
              (click)="categorySelect.emit(t.cat)"
              class="btn-tab"
              [class.btn-tab--active]="selectedId() === t.cat.id"
              [title]="t.cat.title"
            >
              <span class="flex-row-center overflow-hidden-nowrap gap-2 flex-1 min-w-0">
                <span
                  class="icon-box"
                  [style.color]="t.cat.color"
                  [style.background]="t.cat.color + '18'"
                >
                  <i [class]="'ti ' + t.cat.icon"></i>
                </span>
                <span class="tab-text tab-text--wrap">{{ t.cat.title }}</span>
              </span>
              <span
                class="badge badge-s cat-badge shrink-0"
                [attr.data-tone]="t.total > 0 && t.done === t.total ? 'positive' : 'neutral'"
                [class.cat-badge--empty]="t.total === 0"
                [title]="t.done + ' of ' + t.total + levelSuffix() + ' mastered'"
                >{{ t.done }}/{{ t.total }}</span
              >
            </button>
          }
        }
      </div>
    </div>
  `,
  styleUrl: './topic-sidebar.css',
})
export class TopicSidebar {
  readonly mode = input.required<Track>();
  /** Selected topic id; null means All Topics. */
  readonly selectedId = input<string | null>(null);
  readonly groups = input.required<SidebarGroup[]>();
  /** Mastered / total questions in the current track at the selected level. */
  readonly mastered = input(0);
  readonly total = input(0);
  /** " core" / " senior" for count tooltips, so "4 of 12" says what it is counting. */
  readonly levelSuffix = input('');

  readonly modeChange = output<Track>();
  readonly categorySelect = output<CategoryModel | null>();

  protected readonly tracks = TRACKS;
}
