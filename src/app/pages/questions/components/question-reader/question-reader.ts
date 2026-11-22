import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Highlight } from '@shared/pipes/highlight';
import { Answer } from '@features/questions/components/answer/answer';
import { QItem } from '../question-list/question-list';
import { Track, isTrack, trackInfo } from '@features/questions/question';
import { RATINGS, ReviewRating } from '@features/questions/reviews';

/** Reading pane for the selected question: answer, mastered/star toggles and prev/next navigation. */
@Component({
  selector: 'app-question-reader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Highlight, Answer, MatButton, MatIconButton],
  template: `
    <article class="glass-panel reader" [style.--reader-accent]="item().cat.color">
      <div class="reader-top">
        <button
          matButton="tonal"
          data-tone="neutral"
          type="button"
          class="reader-back"
          (click)="openTopics.emit()"
          title="Choose a topic (F)"
        >
          <i matButtonIcon class="ti ti-layout-sidebar-left-expand"></i>
          Topics
        </button>
        <span
          class="reader-cat"
          [style.color]="item().cat.color"
          [style.background]="item().cat.color + '18'"
        >
          <i [class]="'ti ' + item().cat.icon"></i>
          {{ item().cat.title }}
        </span>
        @if (senior()) {
          <span
            class="badge reader-level"
            data-tone="info"
            title="Internals, trade-offs, design or production scenario"
            >Senior</span
          >
        }
        <button
          matButton="outlined"
          data-tone="neutral"
          type="button"
          class="reader-practice btn-xs"
          [attr.aria-pressed]="practice()"
          (click)="togglePractice.emit()"
          [title]="
            practice()
              ? 'Practice mode on: answers stay hidden until you reveal them (P)'
              : 'Practice mode: hide answers until you reveal them (P)'
          "
        >
          <i matButtonIcon [class]="'ti ' + (practice() ? 'ti-eye-off' : 'ti-eye')"></i>
          <span class="reader-practice-label">Practice</span>
        </button>
        <span class="reader-pos">{{ position() }} / {{ total() }}</span>
      </div>

      <div class="reader-head">
        <h2 class="reader-q">
          <span [innerHTML]="item().q | highlight: ''"></span>
        </h2>
        <button
          matIconButton
          type="button"
          class="reader-star"
          [attr.data-tone]="starred() ? 'warning' : 'neutral'"
          (click)="toggleStarred.emit()"
          [title]="starred() ? 'Remove star (S)' : 'Star question (S)'"
          [attr.aria-label]="starred() ? 'Remove star' : 'Star question'"
          [attr.aria-pressed]="starred()"
        >
          <i [class]="'ti ' + (starred() ? 'ti-star-filled' : 'ti-star')"></i>
        </button>
      </div>

      <div class="reader-body">
        @if (practice() && !revealed()) {
          <div class="reader-recall">
            <i class="ti ti-message-question reader-recall-icon"></i>
            <p class="reader-recall-title">Answer it out loud first</p>
            <p class="reader-recall-text">
              Say your quick answer, then the details you would add. Reveal the model answer to
              compare.
            </p>
            <button matButton="filled" type="button" (click)="reveal.emit()">
              <i matButtonIcon class="ti ti-eye"></i>
              Reveal answer <kbd>Space</kbd>
            </button>
          </div>
        } @else {
          <app-answer [categoryId]="item().cat.id" [questionId]="item().id" [toc]="true" />
        }
      </div>

      <div class="reader-links">
        <button matButton="tonal" data-tone="neutral" type="button" (click)="copyQuestion()">
          <i matButtonIcon [class]="'ti ' + (copied() ? 'ti-check' : 'ti-copy')"></i>
          {{ copied() ? 'Copied!' : 'Copy question' }}
        </button>
        <a matButton="tonal" data-tone="neutral" target="_blank" rel="noopener" [href]="docsLink()">
          <i matButtonIcon class="ti ti-external-link"></i>
          {{ track().docsLabel }}
        </a>
        <a
          matButton="tonal"
          data-tone="neutral"
          target="_blank"
          rel="noopener"
          [href]="googleLink()"
        >
          <i matButtonIcon class="ti ti-search"></i>
          Google
        </a>
        <button
          matButton="tonal"
          data-tone="neutral"
          type="button"
          class="reader-shortcuts"
          (click)="showShortcuts.emit()"
          title="Keyboard shortcuts (?)"
        >
          <i matButtonIcon class="ti ti-keyboard"></i>
          Shortcuts <kbd>?</kbd>
        </button>
      </div>

      <!-- Sticky footer: move through questions without scrolling back up -->
      <div class="reader-nav">
        <button
          matButton="tonal"
          data-tone="neutral"
          type="button"
          [disabled]="position() <= 1"
          (click)="prev.emit()"
          title="Previous question (K or ←)"
        >
          <i matButtonIcon class="ti ti-chevron-left"></i>
          <span class="reader-nav-label">Prev</span>
          <kbd>K</kbd>
        </button>

        <div class="reader-rate" role="group" aria-label="How well did you know it?">
          @for (r of ratings; track r.value) {
            <button
              [matButton]="rating() === r.value ? 'tonal' : 'outlined'"
              type="button"
              [attr.data-tone]="rating() === r.value ? rateTone[r.value] : 'neutral'"
              [attr.aria-pressed]="rating() === r.value"
              [title]="r.label + ' (' + r.key + ')' + rateHint[r.value]"
              (click)="rate.emit(r.value)"
            >
              <i [class]="'ti ' + r.icon"></i>
              <span class="reader-rate-label">{{ r.label }}</span>
              <kbd>{{ r.key }}</kbd>
            </button>
          }
        </div>

        <button
          matButton="tonal"
          data-tone="neutral"
          type="button"
          [disabled]="position() >= total()"
          (click)="next.emit()"
          title="Next question (J or →)"
        >
          <kbd>J</kbd>
          <span class="reader-nav-label">Next</span>
          <i matButtonIcon iconPositionEnd class="ti ti-chevron-right"></i>
        </button>
      </div>
    </article>
  `,
  styleUrl: './question-reader.css',
})
export class QuestionReader {
  readonly item = input.required<QItem>();
  readonly position = input.required<number>();
  readonly total = input.required<number>();
  readonly starred = input(false);
  readonly mode = input<string>('angular');
  /** Practice mode hides the answer until `revealed`. */
  readonly practice = input(false);
  readonly revealed = input(false);
  /** Last self-rating for this question, kept in step with the mastered flag. */
  readonly rating = input<ReviewRating | null>(null);

  readonly prev = output<void>();
  readonly next = output<void>();
  /** Opens the topics drawer. */
  readonly openTopics = output<void>();
  readonly toggleStarred = output<void>();
  readonly showShortcuts = output<void>();
  readonly reveal = output<void>();
  readonly rate = output<ReviewRating>();

  protected readonly ratings = RATINGS;
  protected readonly rateHint: Record<ReviewRating, string> = {
    nailed: ': marks it mastered',
    shaky: ': comes back sooner in Mock Me',
    blanked: ': un-marks it and brings it back first',
  };
  /** Button tone for the selected rating (same colours as Mock Me). */
  protected readonly rateTone: Record<ReviewRating, string> = {
    nailed: 'positive',
    shaky: 'warning',
    blanked: 'negative',
  };
  readonly togglePractice = output<void>();

  /** Key of the question last copied, so "Copied!" doesn't carry over to the next question. */
  private readonly copiedKey = signal<string | null>(null);
  protected readonly copied = computed(() => this.copiedKey() === this.item().key);

  protected readonly track = computed(() =>
    trackInfo(isTrack(this.mode()) ? (this.mode() as Track) : 'angular'),
  );

  protected readonly senior = computed(() => this.item().senior);

  protected readonly docsLink = computed(() => {
    const q = encodeURIComponent(this.item().q);
    return `https://www.google.com/search?q=site%3A${this.track().docsSite}+${q}`;
  });

  protected readonly googleLink = computed(() => {
    const query = `${this.track().searchPrefix} ${this.item().q}`;
    return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  });

  copyQuestion() {
    const key = this.item().key;
    // Clipboard is missing on insecure origins and rejects without permission or focus
    navigator.clipboard
      ?.writeText(this.item().q)
      .then(() => {
        this.copiedKey.set(key);
        setTimeout(() => {
          if (this.copiedKey() === key) this.copiedKey.set(null);
        }, 2000);
      })
      .catch(() => undefined);
  }
}
