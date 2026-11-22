import { Component, OnInit, signal, computed, inject, injectAsync } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import {
  DailyLearningService,
  LearningMode,
} from '@features/daily-learning/daily-learning.service';
import { CategoryModel, TRACKS, Track, isTrack, trackOf } from '@features/questions/question';
import { Answer } from '@features/questions/components/answer/answer';
import { RichText } from '@shared/ui/content-blocks/rich-text';
import { readString, readStringList, writeJson } from '@core/storage/storage';

const TRACKS_KEY = 'daily_tracks';

/** Saved track selection; first visit starts from the track last used in Interview Q&A. */
function readSavedTracks(): Track[] {
  const saved = readStringList(TRACKS_KEY).filter(isTrack);
  if (saved.length) return TRACKS.map((t) => t.id).filter((id) => saved.includes(id));
  const lastQa = readString('prep_mode');
  return [isTrack(lastQa) ? lastQa : 'angular'];
}

type ViewState = 'setup' | 'session';

@Component({
  selector: 'app-daily-learning',
  imports: [Answer, RichText, MatButton, MatProgressBar, MatProgressSpinner],
  template: `
    <div class="dl-shell">
      <div class="dl-glow"></div>

      <div class="dl-wrapper">
        <!-- Top bar -->
        <div class="dl-topbar">
          <!-- Streak badge -->
          @if (streak() > 0) {
            <div class="streak-badge">
              <span class="streak-fire">🔥</span>
              {{ streak() }} day{{ streak() === 1 ? '' : 's' }} streak
            </div>
          } @else {
            <div class="streak-badge streak-badge--zero">
              <i class="ti ti-flame"></i>
              Start your streak today
            </div>
          }
        </div>

        <!-- Page header -->
        <div class="dl-page-header animate-in">
          <div class="dl-page-icon"><i class="ti ti-calendar-stats"></i></div>
          <h1 class="dl-page-title">Daily Learning</h1>
          <p class="dl-page-sub">10 questions · refreshes every day · track your streak</p>
        </div>

        <!-- ── SETUP VIEW ────────────────────────────────────────────────── -->
        @if (view() === 'setup') {
          <!-- Step 1: track. The first choice, so it gets cards rather than a small toggle -->
          <section class="step" aria-labelledby="step-track">
            <h2 class="step-head" id="step-track">
              <span class="step-num" aria-hidden="true">1</span> Choose your tracks
              <span class="step-hint">Pick one or more</span>
            </h2>
            <div class="track-cards" role="group" aria-labelledby="step-track">
              @for (t of tracks; track t.id) {
                <button
                  type="button"
                  role="checkbox"
                  class="track-card"
                  [class.track-card--active]="isTrackSelected(t.id)"
                  [attr.aria-checked]="isTrackSelected(t.id)"
                  [title]="isOnlyTrack(t.id) ? 'At least one track stays selected' : ''"
                  [style.--track]="trackColor[t.id]"
                  (click)="toggleTrack(t.id)"
                >
                  <span class="track-card-icon"><i [class]="'ti ' + t.icon"></i></span>
                  <span class="track-card-text">
                    <span class="track-card-title">{{ t.label }}</span>
                    <span class="track-card-desc">{{ trackBlurb[t.id] }}</span>
                  </span>
                  @if (trackCounts()[t.id]; as n) {
                    <span class="track-card-count">{{ n }} questions</span>
                  }
                  @if (isTrackSelected(t.id)) {
                    <span class="mode-check" aria-hidden="true"><i class="ti ti-check"></i></span>
                  }
                </button>
              }
            </div>
          </section>

          <!-- Step 2: mode -->
          <h2 class="step-head" id="step-mode">
            <span class="step-num" aria-hidden="true">2</span> Choose a learning mode
          </h2>
          <div class="mode-cards animate-in">
            <!-- Single Topic -->
            <button
              class="mode-card"
              [class.mode-card--active]="selectedMode() === 'single'"
              (click)="selectMode('single')"
              id="mode-single"
            >
              @if (selectedMode() === 'single') {
                <span class="mode-check"><i class="ti ti-check"></i></span>
              }
              <div class="mode-card-icon mode-card-icon--single">
                <i class="ti ti-target-arrow"></i>
              </div>
              <div class="mode-card-title">Single Topic</div>
              <div class="mode-card-desc">
                Focus deeply on one category. Up to 10 questions from your chosen topic.
              </div>
            </button>

            <!-- Mixed Topics -->
            <button
              class="mode-card"
              [class.mode-card--active]="selectedMode() === 'mixed'"
              (click)="selectMode('mixed')"
              id="mode-mixed"
            >
              @if (selectedMode() === 'mixed') {
                <span class="mode-check"><i class="ti ti-check"></i></span>
              }
              <div class="mode-card-icon mode-card-icon--mixed">
                <i class="ti ti-layers-intersect"></i>
              </div>
              <div class="mode-card-title">Mixed Topics</div>
              <div class="mode-card-desc">
                Pick 2–4 topics. Questions spread evenly across your selection.
              </div>
            </button>

            <!-- Random -->
            <button
              class="mode-card"
              [class.mode-card--active]="selectedMode() === 'random'"
              (click)="selectMode('random')"
              id="mode-random"
            >
              @if (selectedMode() === 'random') {
                <span class="mode-check"><i class="ti ti-check"></i></span>
              }
              <div class="mode-card-icon mode-card-icon--random">
                <i class="ti ti-dice-5"></i>
              </div>
              <div class="mode-card-title">Random / All Topics</div>
              <div class="mode-card-desc">
                Surprise selection from every topic in your tracks. Same set all day.
              </div>
            </button>
          </div>

          <!-- Topic selector (Single / Mixed) -->
          @if (selectedMode() === 'single' || selectedMode() === 'mixed') {
            <div class="topic-section">
              <h2 class="step-head">
                <span class="step-num" aria-hidden="true">3</span>
                {{ selectedMode() === 'single' ? 'Pick a topic' : 'Pick 2–4 topics' }}
              </h2>
              <p class="topic-hint">
                {{
                  selectedMode() === 'single'
                    ? 'Up to 10 questions will be from this category.'
                    : selectedTopics().length + ' selected — questions spread evenly.'
                }}
              </p>
              @for (group of topicGroups(); track group.track.id) {
                @if (topicGroups().length > 1) {
                  <p class="topic-group-label" [style.--track]="trackColor[group.track.id]">
                    <i [class]="'ti ' + group.track.icon" aria-hidden="true"></i>
                    {{ group.track.label }}
                  </p>
                }
                <div class="topic-chips">
                  @for (cat of group.cats; track cat.id) {
                    <button
                      type="button"
                      class="topic-chip chip"
                      [matButton]="isTopicSelected(cat.id) ? 'tonal' : 'outlined'"
                      [attr.data-tone]="isTopicSelected(cat.id) ? 'info' : 'neutral'"
                      [attr.aria-pressed]="isTopicSelected(cat.id)"
                      [id]="'topic-' + cat.id"
                      (click)="toggleTopic(cat.id)"
                    >
                      <span class="topic-chip-dot" [style.background]="cat.color"></span>
                      {{ cat.title }}
                      <span class="topic-chip-count">({{ cat.questions.length }})</span>
                    </button>
                  }
                </div>
              }
            </div>
          }

          <!-- Generate CTA -->
          <button
            matButton="filled"
            type="button"
            class="btn-m"
            id="btn-generate-session"
            [disabled]="!canGenerate()"
            (click)="generate()"
          >
            <i matButtonIcon class="ti ti-sparkles"></i>
            Generate Today's Questions
          </button>
          @if (bankError()) {
            <p class="bank-error" role="alert">
              <i class="ti ti-wifi-off"></i> Couldn't load the question bank.
              <button
                matButton="tonal"
                data-tone="neutral"
                type="button"
                class="btn-xs"
                (click)="reload()"
              >
                <i matButtonIcon class="ti ti-refresh"></i>
                Reload
              </button>
            </p>
          }
        }

        <!-- ── SESSION VIEW ───────────────────────────────────────────────── -->
        @if (view() === 'session' && session()) {
          <div class="animate-in">
            <!-- Session header -->
            <div class="session-header">
              <div class="session-meta">
                <span class="session-date-label">{{ formattedDate() }}</span>
                <span class="session-title"
                  >Today's {{ session()!.questions.length }} Questions</span
                >
                <span class="badge session-mode-tag" data-tone="info">
                  <i [class]="'ti ' + modeIcon()"></i>
                  {{ modeLabel() }}
                </span>
              </div>
              <div class="session-actions">
                <button
                  matButton="tonal"
                  data-tone="neutral"
                  type="button"
                  id="btn-restart"
                  (click)="restart()"
                >
                  <i matButtonIcon class="ti ti-refresh"></i>
                  Change Mode
                </button>
              </div>
            </div>

            <!-- Progress bar -->
            <div class="progress-bar-wrap">
              <div class="progress-row">
                <span class="progress-label">Progress</span>
                <span class="progress-count"
                  >{{ completedCount() }} / {{ session()!.questions.length }}</span
                >
              </div>
              <mat-progress-bar
                mode="determinate"
                class="progress-track progress-gradient"
                aria-label="Questions understood"
                [value]="progress()"
              />
            </div>

            <!-- Question cards -->
            <div class="questions-list">
              @for (q of session()!.questions; track $index; let i = $index) {
                <div class="q-card" [class.q-card--done]="session()!.completed[i]">
                  <!-- Card header (click to expand) -->
                  <div
                    class="q-card-header"
                    (click)="toggleExpand(i)"
                    (keydown.enter)="toggleExpand(i)"
                    (keydown.space)="toggleExpand(i); $event.preventDefault()"
                    role="button"
                    tabindex="0"
                    [attr.aria-expanded]="expandedIndex() === i"
                    [id]="'q-card-' + i"
                  >
                    <!-- Number / check -->
                    <div class="q-number" [class.q-number--done]="session()!.completed[i]">
                      @if (session()!.completed[i]) {
                        <i class="ti ti-check"></i>
                      } @else {
                        {{ i + 1 }}
                      }
                    </div>

                    <!-- Question text -->
                    <p class="q-text" [class.q-text--done]="session()!.completed[i]">
                      <app-rich-text [text]="q.text" />
                    </p>

                    <!-- Category tag -->
                    <span
                      class="q-cat-tag"
                      [style.color]="q.categoryColor"
                      [style.background]="q.categoryColor + '18'"
                      style="border: 1px solid currentColor; border-color: {{ q.categoryColor }}30"
                    >
                      <i [class]="'ti ' + q.categoryIcon" style="font-size:10px"></i>
                      {{ q.categoryTitle }}
                    </span>

                    <!-- Chevron -->
                    <i
                      class="ti ti-chevron-down q-chevron"
                      [class.q-chevron--open]="expandedIndex() === i"
                    ></i>
                  </div>

                  <!-- Expanded body -->
                  @if (expandedIndex() === i) {
                    <div class="q-body">
                      <div class="think-box">
                        <p class="think-label">💭 Think space</p>
                        <p class="think-text">
                          Take a moment to formulate your answer before looking it up. Consider edge
                          cases, real-world examples, and how you'd explain this in an interview
                          setting.
                        </p>
                      </div>

                      @if (revealed().has(i)) {
                        <div class="q-answer">
                          <!-- The answer renderer is its own chunk, fetched on the first reveal -->
                          @defer (on immediate) {
                            <app-answer [categoryId]="q.categoryId" [questionId]="q.id ?? ''" />
                          } @loading (after 150ms; minimum 300ms) {
                            <div class="defer-loading" aria-live="polite">
                              <mat-progress-spinner
                                mode="indeterminate"
                                class="inline-spinner"
                                [diameter]="16"
                                [strokeWidth]="2"
                              />
                              Loading answer…
                            </div>
                          }
                        </div>
                      }

                      <div class="q-actions">
                        <button
                          matButton="tonal"
                          data-tone="brand"
                          type="button"
                          [attr.aria-expanded]="revealed().has(i)"
                          (click)="toggleReveal(i)"
                        >
                          <i
                            matButtonIcon
                            [class]="'ti ' + (revealed().has(i) ? 'ti-eye-off' : 'ti-eye')"
                          ></i>
                          {{ revealed().has(i) ? 'Hide Answer' : 'Reveal Answer' }}
                        </button>
                        <button
                          matButton="tonal"
                          type="button"
                          [attr.data-tone]="session()!.completed[i] ? 'positive' : 'info'"
                          [id]="'btn-understood-' + i"
                          (click)="markUnderstood(i)"
                        >
                          <i
                            matButtonIcon
                            [class]="
                              'ti ' + (session()!.completed[i] ? 'ti-circle-check' : 'ti-brain')
                            "
                          ></i>
                          {{
                            session()!.completed[i] ? 'Mark as Pending' : 'Got it! Mark Understood'
                          }}
                        </button>
                      </div>
                    </div>
                  }
                </div>
              }
            </div>

            <!-- Completion banner -->
            @if (isComplete()) {
              <div class="completion-banner">
                <div class="completion-emoji">🎉</div>
                <p class="completion-title">Session Complete!</p>
                <p class="completion-sub">
                  You've reviewed all {{ session()!.questions.length }} questions for today. Come
                  back tomorrow for a fresh set.
                  @if (streak() > 0) {
                    <br />🔥 Keep your {{ streak() }}-day streak going!
                  }
                </p>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './daily-learning.css',
})
export class DailyLearning implements OnInit {
  private dailyService = inject(DailyLearningService);
  // Only the setup screen needs the question bank; a saved session renders without it
  private readonly questionBank = injectAsync(() =>
    import('@features/questions/data/question-bank').then((m) => m.Question),
  );

  // ── Signals ──────────────────────────────────────────────────────────────
  view = signal<ViewState>('setup');
  selectedMode = signal<LearningMode>('random');
  selectedTopics = signal<string[]>([]);
  expandedIndex = signal<number | null>(null);
  /** Tracks the day's questions come from; always at least one, kept in TRACKS order. */
  selectedTracks = signal<Track[]>(readSavedTracks());
  readonly tracks = TRACKS;

  readonly trackBlurb: Record<Track, string> = {
    foundations: 'JavaScript, TypeScript, the web and interview rounds',
    angular: 'Components, signals, RxJS, routing and architecture',
    nodejs: 'Runtime, APIs, data, scaling and cloud',
  };

  /** Questions per track, shown on the track cards once the bank has loaded. */
  protected readonly trackCounts = computed(() => {
    const counts: Partial<Record<Track, number>> = {};
    for (const c of this.allCategories()) {
      const t = trackOf(c.id);
      counts[t] = (counts[t] ?? 0) + c.questions.length;
    }
    return counts;
  });

  readonly trackColor: Record<Track, string> = {
    foundations: 'var(--color-track-foundations)',
    angular: 'var(--color-track-angular)',
    nodejs: 'var(--color-track-nodejs)',
  };

  session = this.dailyService.session;
  streak = this.dailyService.streak;
  completedCount = this.dailyService.completedCount;
  progress = this.dailyService.progress;
  isComplete = this.dailyService.isComplete;

  allCategories = signal<CategoryModel[]>([]);

  modeCategories = computed(() => {
    const tracks = this.selectedTracks();
    return this.allCategories().filter((c) => tracks.includes(trackOf(c.id)));
  });

  canGenerate = computed(() => {
    const mode = this.selectedMode();
    if (!this.allCategories().length) return false; // question bank still loading
    if (mode === 'random') return true;
    if (mode === 'single') return this.selectedTopics().length === 1;
    if (mode === 'mixed') {
      const n = this.selectedTopics().length;
      return n >= 2 && n <= 4;
    }
    return false;
  });

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  /** The question bank chunk failed to load (offline, or a deploy replaced it). */
  bankError = signal(false);

  ngOnInit() {
    this.loadBank();
    this.dailyService.refreshStreak();

    // Try to restore today's session
    const existing = this.dailyService.loadTodaySession();
    if (existing) {
      this.selectedMode.set(existing.mode);
      this.selectedTopics.set(existing.topicIds);
      this.view.set('session');
    }
  }

  private loadBank() {
    this.questionBank()
      .then((bank) => this.allCategories.set(bank.getCategories()))
      .catch(() => this.bankError.set(true));
  }

  /** injectAsync caches a failed load, and a stale deploy needs fresh chunk names: reload. */
  reload() {
    location.reload();
  }

  // ── Mode / topic selection ────────────────────────────────────────────────
  /** Topics of the selected tracks, grouped by track for the topic picker. */
  protected readonly topicGroups = computed(() => {
    const cats = this.modeCategories();
    return this.tracks
      .filter((t) => this.selectedTracks().includes(t.id))
      .map((track) => ({ track, cats: cats.filter((c) => trackOf(c.id) === track.id) }));
  });

  isTrackSelected(track: Track): boolean {
    return this.selectedTracks().includes(track);
  }

  isOnlyTrack(track: Track): boolean {
    const tracks = this.selectedTracks();
    return tracks.length === 1 && tracks[0] === track;
  }

  /** Adds or removes a track; the last selected track can't be removed. */
  toggleTrack(track: Track) {
    if (this.isOnlyTrack(track)) return;
    const current = this.selectedTracks();
    const next = TRACKS.map((t) => t.id).filter((id) =>
      id === track ? !current.includes(id) : current.includes(id),
    );
    this.selectedTracks.set(next);
    writeJson(TRACKS_KEY, next);
    // Keep picked topics that still belong to a selected track
    this.selectedTopics.update((ids) => ids.filter((id) => next.includes(trackOf(id))));
  }

  selectMode(m: LearningMode) {
    this.selectedMode.set(m);
    this.selectedTopics.set([]);
    this.expandedIndex.set(null);
  }

  isTopicSelected(id: string): boolean {
    return this.selectedTopics().includes(id);
  }

  toggleTopic(id: string) {
    const current = this.selectedTopics();
    if (current.includes(id)) {
      this.selectedTopics.set(current.filter((t) => t !== id));
    } else {
      const mode = this.selectedMode();
      if (mode === 'single') {
        this.selectedTopics.set([id]);
      } else {
        if (current.length < 4) {
          this.selectedTopics.set([...current, id]);
        }
      }
    }
  }

  // ── Generation ────────────────────────────────────────────────────────────
  generate() {
    this.dailyService.generateSession(
      this.selectedMode(),
      this.modeCategories(),
      this.selectedTopics(),
    );
    this.expandedIndex.set(null);
    this.revealed.set(new Set());
    this.view.set('session');
  }

  restart() {
    this.dailyService.clearSession();
    this.selectedTopics.set([]);
    this.expandedIndex.set(null);
    this.revealed.set(new Set());
    this.view.set('setup');
  }

  // ── Card interaction ──────────────────────────────────────────────────────
  /** Indexes of questions whose model answer is shown */
  revealed = signal<Set<number>>(new Set());

  toggleReveal(index: number) {
    this.revealed.update((set) => {
      const next = new Set(set);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  toggleExpand(index: number) {
    this.expandedIndex.update((cur) => (cur === index ? null : index));
  }

  markUnderstood(index: number) {
    this.dailyService.toggleComplete(index);
  }

  // ── Display helpers ───────────────────────────────────────────────────────
  /** The session's own date, so a tab left open past midnight doesn't relabel yesterday's set. */
  formattedDate(): string {
    const [y, m, d] = (this.session()?.date ?? this.dailyService.today()).split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  modeLabel(): string {
    const labels: Record<LearningMode, string> = {
      single: 'Single Topic',
      mixed: 'Mixed Topics',
      random: 'Random / All Topics',
    };
    return labels[this.selectedMode()];
  }

  modeIcon(): string {
    const icons: Record<LearningMode, string> = {
      single: 'ti-target-arrow',
      mixed: 'ti-layers-intersect',
      random: 'ti-dice-5',
    };
    return icons[this.selectedMode()];
  }
}
