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
  output,
} from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatOption } from '@angular/material/core';
import { MatFormField } from '@angular/material/form-field';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { CategoryModel, Level, Track, trackInfo } from '@features/questions/question';
import { Answer } from '@features/questions/components/answer/answer';
import { RichText } from '@shared/ui/content-blocks/rich-text';
import { RATINGS } from '@features/questions/reviews';
import { MockFocus, MockRating, MockSessionStore, formatClock } from './mock-session.store';

export type { MockItem } from './mock-session.store';

const RATING_LABEL: Record<MockRating, string> = {
  nailed: 'Nailed it',
  shaky: 'Shaky',
  blanked: 'Blanked',
  skipped: 'Skipped',
};

/**
 * Mock Me: a timed mock interview over the questions currently on screen.
 * Runs either a fixed-length session that ends in a summary, or endless free practice.
 */
@Component({
  selector: 'app-mock-interview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Answer,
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
  providers: [MockSessionStore],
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
            @if (store.phase() === 'question') {
              <span class="mock-count">
                @if (store.isSession()) {
                  Question {{ store.position() }} of {{ store.deckSize() }}
                } @else {
                  Free practice · {{ store.position() }} / {{ store.deckSize() }}
                }
              </span>
            }
          </span>
          <div class="mock-top-actions">
            @if (store.phase() === 'question') {
              <button
                type="button"
                class="mock-clock btn-xs"
                [matButton]="store.timeUp() && !store.revealed() ? 'tonal' : 'outlined'"
                [attr.data-tone]="store.timeUp() && !store.revealed() ? 'warning' : 'neutral'"
                [attr.aria-pressed]="store.timerEnabled()"
                [attr.aria-label]="store.timerEnabled() ? null : 'Timer off'"
                [title]="store.timerEnabled() ? 'Turn timer off (T)' : 'Turn timer on (T)'"
                (click)="store.toggleTimer()"
              >
                <i
                  matButtonIcon
                  [class]="'ti ' + (store.timerEnabled() ? 'ti-clock' : 'ti-clock-off')"
                ></i>
                @if (store.timerEnabled()) {
                  {{ store.timeUp() ? "Time's up" : store.clock() }}
                }
              </button>
            }
            <button
              matIconButton
              type="button"
              class="btn-xs"
              data-tone="neutral"
              aria-label="Close mock interview"
              (click)="store.phase() === 'question' ? end() : closed.emit()"
              [title]="
                store.phase() === 'question' && store.results().length
                  ? 'End session (Esc)'
                  : 'Close (Esc)'
              "
            >
              <i class="ti ti-x"></i>
            </button>
          </div>
        </div>

        @switch (store.phase()) {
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
                      [value]="store.topic()"
                      (selectionChange)="store.setTopic($event.value)"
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
                    [value]="store.level()"
                    (change)="store.setLevel($event.value)"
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
                    [value]="store.focus()"
                    (change)="store.setFocus($event.value)"
                  >
                    @for (f of focusOptions; track f.id) {
                      <mat-button-toggle [value]="f.id" [title]="f.hint">{{
                        f.label
                      }}</mat-button-toggle>
                    }
                  </mat-button-toggle-group>
                </div>

                <p class="mock-scope" aria-live="polite">
                  @if (store.pool().length) {
                    <strong>{{ store.pool().length }}</strong>
                    question{{ store.pool().length === 1 ? '' : 's' }} in scope
                  } @else {
                    No questions match.
                    @if (store.scopeNarrowed()) {
                      <button class="text-link" type="button" (click)="store.resetScope()">
                        Use all {{ trackLabel() }} questions
                      </button>
                    }
                  }
                </p>
              </section>

              @if (store.pool().length) {
                <section class="mock-group" aria-labelledby="mock-session-title">
                  <h3 class="mock-group-title" id="mock-session-title">Session</h3>

                  <div class="mock-field">
                    <span class="mock-field-label" id="mock-size-label">Length</span>
                    <mat-button-toggle-group
                      aria-labelledby="mock-size-label"
                      [hideSingleSelectionIndicator]="true"
                      [value]="store.sizeValue()"
                      (change)="store.setSize($event.value)"
                    >
                      @for (c of store.sizeChips(); track c.value) {
                        <mat-button-toggle [value]="c.value">{{ c.label }}</mat-button-toggle>
                      }
                    </mat-button-toggle-group>
                  </div>

                  <div class="mock-field">
                    <span class="mock-field-label">Timer</span>
                    <mat-slide-toggle
                      hideIcon
                      aria-label="Thinking timer"
                      [checked]="store.timerEnabled()"
                      (change)="store.toggleTimer()"
                    />
                    <span class="mock-switch-text">
                      {{ store.timerEnabled() ? 'Thinking timer on' : 'Thinking timer off' }}
                      <span class="mock-switch-help"
                        >2 min per question · 5 for design & coding</span
                      >
                    </span>
                  </div>
                </section>

                <div class="mock-actions">
                  <button
                    matButton="filled"
                    type="button"
                    class="btn-m"
                    (click)="store.startSession()"
                  >
                    <i matButtonIcon class="ti ti-player-play"></i>
                    Start {{ store.effectiveSize() }}-question session
                    <kbd class="mock-kbd-inline">Enter</kbd>
                  </button>
                  <button
                    matButton="tonal"
                    data-tone="neutral"
                    type="button"
                    class="btn-m"
                    (click)="store.startFree()"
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
            @if (store.current(); as item) {
              @if (store.timerEnabled()) {
                <mat-progress-bar
                  mode="determinate"
                  class="mock-timer progress-xs"
                  aria-hidden="true"
                  [class.mock-timer--low]="store.secondsLeft() <= 30"
                  [value]="(store.secondsLeft() / (store.secondsTotal() || 1)) * 100"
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
                  @if (store.isPrepared(item.id)) {
                    <span class="badge" data-tone="positive"
                      ><i class="ti ti-circle-check"></i> Mastered</span
                    >
                  }
                  @if (store.lastRating(item.id); as r) {
                    <span class="badge" [attr.data-tone]="ratingTone[r]">
                      Last time: {{ ratingLabel[r] }}
                    </span>
                  }
                </div>
              </div>

              @if (store.revealed()) {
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
                        (click)="store.rate(r.value)"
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
                  [attr.data-tone]="store.timeUp() && !store.revealed() ? 'warning' : 'neutral'"
                  title="Space"
                  (click)="store.toggleReveal()"
                >
                  <i
                    matButtonIcon
                    [class]="'ti ' + (store.revealed() ? 'ti-eye-off' : 'ti-eye')"
                  ></i>
                  {{ store.revealed() ? 'Hide Answer' : 'Reveal Answer' }}
                </button>
                <button
                  matButton="tonal"
                  data-tone="neutral"
                  type="button"
                  title="N"
                  (click)="store.rate('skipped')"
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
                @if (store.results().length) {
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
            @let s = store.summary();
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
                @for (r of store.results(); track $index) {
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
                  <button matButton="filled" type="button" title="R" (click)="store.retryMissed()">
                    <i matButtonIcon class="ti ti-repeat"></i>
                    Retry {{ s.missed.length }} missed
                  </button>
                  @if (s.unstarredMissed.length) {
                    <button
                      matButton="tonal"
                      data-tone="neutral"
                      type="button"
                      (click)="store.starMissed()"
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
                  (click)="store.newSession()"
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
  protected readonly store = inject(MockSessionStore);

  /** Every topic of the current track. Mock Me picks its own scope from these. */
  topics = input.required<CategoryModel[]>();
  mode = input<Track>('angular');
  closed = output<void>();

  protected readonly docsLabel = computed(() => trackInfo(this.mode()).docsLabel);
  protected readonly trackLabel = computed(() => trackInfo(this.mode()).label);

  protected readonly levelOptions: { id: 'all' | Level; label: string }[] = [
    { id: 'all', label: 'All levels' },
    { id: 'core', label: 'Core' },
    { id: 'senior', label: 'Senior' },
  ];
  protected readonly focusOptions: { id: MockFocus; label: string; hint: string }[] = [
    { id: 'all', label: 'Everything', hint: 'All questions; weak and unmastered ones come first' },
    { id: 'unprepared', label: 'Unmastered', hint: 'Only questions you have not mastered' },
    { id: 'starred', label: 'Starred', hint: 'Only questions you starred' },
  ];
  /** Topic picker values: '' is "all topics"; ids map to titles through `topicName`. */
  protected readonly topicIds = computed(() => ['', ...this.topics().map((t) => t.id)]);
  protected readonly topicName = (id: string): string =>
    id ? (this.topics().find((t) => t.id === id)?.title ?? id) : `All ${this.trackLabel()} topics`;

  readonly ratings = RATINGS;
  readonly ratingLabel = RATING_LABEL;
  /** Status tone per rating, for buttons and badges. */
  protected readonly ratingTone: Record<MockRating, string> = {
    nailed: 'positive',
    shaky: 'warning',
    blanked: 'negative',
    skipped: 'neutral',
  };
  readonly fmt = formatClock;

  constructor() {
    // The page's track and topics; restores the topic last used for this track
    effect(() => this.store.setContext(this.mode(), this.topics()));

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
      host.remove();
      background.forEach((el) => (el.inert = false));
      document.body.style.overflow = bodyOverflow;
      opener?.focus?.();
    });
  }

  /** Ends the run: results if anything was answered, otherwise closes. */
  end() {
    if (this.store.end()) this.closed.emit();
  }

  docsUrl(question: string): string {
    const q = encodeURIComponent(question);
    return `https://www.google.com/search?q=site%3A${trackInfo(this.mode()).docsSite}+${q}`;
  }

  /** Keyboard shortcuts while the card is open. Returns true if the key was handled. */
  handleKey(e: KeyboardEvent): boolean {
    const onControl = !!(e.target as HTMLElement | null)?.closest('button, a');
    const outcome = this.store.handleKey(e.key, { repeat: e.repeat, onControl });
    if (outcome === 'close') this.closed.emit();
    return outcome !== 'ignored';
  }
}
