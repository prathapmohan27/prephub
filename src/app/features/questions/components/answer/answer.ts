import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  resource,
} from '@angular/core';
import type { ContentBlock } from '@shared/models/content-model';
import { AnswerService } from '../../answer.service';
import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ContentBlocks } from '@shared/ui/content-blocks/content-blocks';
import { RichText } from '@shared/ui/content-blocks/rich-text';

/** Section headings worth a highlighted, shorter chip in the table of contents. */
const KEY_SECTIONS: Record<string, string> = {
  'Follow-up questions interviewers ask': 'Interviewer follow-ups',
  'Common mistakes': 'Common mistakes',
};

/** After this long without a review, an answer is flagged as possibly out of date. */
const STALE_AFTER_DAYS = 365;

const DATE_FORMAT = new Intl.DateTimeFormat(undefined, {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

type ReviewState = 'reviewed' | 'stale' | 'unreviewed';

/** How the review line reads for a `reviewedAt` value (YYYY-MM-DD, validated by check-answers). */
export function reviewStatus(
  reviewedAt: string | undefined,
  now = new Date(),
): { state: ReviewState; text: string; icon: string } {
  const [y, m, d] = (reviewedAt ?? '').split('-').map(Number);
  if (!y || !m || !d) {
    return { state: 'unreviewed', text: 'Not yet reviewed', icon: 'ti-clock-question' };
  }
  // Local midnight, so the shown day doesn't shift with the time zone
  const date = new Date(y, m - 1, d);
  const label = DATE_FORMAT.format(date);
  const ageDays = (now.getTime() - date.getTime()) / 86_400_000;
  return ageDays > STALE_AFTER_DAYS
    ? {
        state: 'stale',
        text: `Last reviewed ${label}: may be out of date`,
        icon: 'ti-alert-triangle',
      }
    : { state: 'reviewed', text: `Reviewed ${label}`, icon: 'ti-circle-check' };
}

/** Shows the model answer for a question: a short interview answer, then the detailed explanation. */
@Component({
  selector: 'app-answer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContentBlocks, RichText, MatButton, MatProgressSpinner],
  template: `
    @let ready = cached();
    @if (ready === undefined && answer.isLoading()) {
      <div class="ans-loading" aria-live="polite">
        <mat-progress-spinner
          mode="indeterminate"
          class="inline-spinner"
          [diameter]="16"
          [strokeWidth]="2"
        />
        Loading answer…
      </div>
    } @else if (ready === undefined && answer.error()) {
      <div class="ans-empty">
        <i class="ti ti-wifi-off"></i>
        <span>Couldn't load the answer.</span>
        <button
          matButton="tonal"
          type="button"
          data-tone="neutral"
          class="btn-xs"
          (click)="answer.reload()"
        >
          <i matButtonIcon class="ti ti-refresh"></i>
          Try again
        </button>
      </div>
    } @else if (ready !== undefined ? ready : answer.value(); as a) {
      <section class="ans-quick" aria-label="Quick answer">
        <span class="ans-label"><i class="ti ti-bolt"></i> Quick answer</span>
        <p class="ans-summary"><app-rich-text [text]="a.summary" /></p>
      </section>

      @if (a.details.length) {
        <section class="ans-details" aria-label="Detailed explanation">
          <span class="ans-label ans-label--muted"
            ><i class="ti ti-book-2"></i> Detailed explanation</span
          >
          @let sections = toc() ? outline(a.details) : [];
          @if (sections.length >= 3) {
            <nav class="ans-toc" aria-label="Sections in this answer">
              @for (sec of sections; track sec.index) {
                <button
                  type="button"
                  class="ans-toc-chip chip btn-xs"
                  [matButton]="sec.key ? 'tonal' : 'outlined'"
                  [attr.data-tone]="sec.key ? 'info' : 'neutral'"
                  [title]="sec.label"
                  (click)="jumpTo(sec.index)"
                >
                  {{ sec.label }}
                </button>
              }
            </nav>
          }
          <app-content-blocks [blocks]="a.details" [anchors]="toc()" />
        </section>
      }

      <footer class="ans-trust" aria-label="Sources and review status">
        @if (a.sources?.length) {
          <span class="ans-label ans-label--muted"><i class="ti ti-link"></i> Sources</span>
          <ul class="ans-sources">
            @for (s of a.sources; track s.url) {
              <li>
                <a [href]="s.url" target="_blank" rel="noopener noreferrer"
                  >{{ s.label }} <i class="ti ti-external-link" aria-hidden="true"></i
                ></a>
              </li>
            }
          </ul>
        }
        @let review = reviewStatus(a.reviewedAt);
        <p class="ans-reviewed" [attr.data-state]="review.state">
          <i class="ti" [class]="review.icon" aria-hidden="true"></i>
          {{ review.text }}
        </p>
      </footer>
    } @else {
      <div class="ans-empty">
        <i class="ti ti-hourglass"></i>
        <span>An answer for this question hasn't been written yet.</span>
      </div>
    }
  `,
  styleUrl: './answer.css',
})
export class Answer {
  readonly categoryId = input.required<string>();
  /** Stable question id (answers are keyed by id). */
  readonly questionId = input.required<string>();
  /** Show a table of contents built from the answer's headings (used by the reader). */
  readonly toc = input(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly reviewStatus = reviewStatus;

  private readonly answers = inject(AnswerService);

  /** Already-loaded answer, shown immediately so prev/next doesn't flash "Loading…". */
  protected readonly cached = computed(() =>
    this.answers.peek(this.categoryId(), this.questionId()),
  );

  /** Headings of the detailed answer, for the table of contents. */
  protected outline(blocks: ContentBlock[]): { index: number; label: string; key: boolean }[] {
    return blocks.flatMap((b, index) => {
      if ((b.type !== 'heading3' && b.type !== 'heading2') || !b.text) return [];
      const label = b.text.replace(/[`*]/g, '').replace(/^\d+\.\s+/, '');
      // The interviewer drill-down sections are the most useful: short labels and a distinct chip
      const short = KEY_SECTIONS[label];
      return [{ index, label: short ?? label, key: !!short }];
    });
  }

  protected jumpTo(index: number) {
    this.host.nativeElement
      .querySelector(`[data-anchor="${index}"]`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected readonly answer = resource({
    params: () => ({ categoryId: this.categoryId(), questionId: this.questionId() }),
    loader: ({ params }) => this.answers.getAnswer(params.categoryId, params.questionId),
  });
}
