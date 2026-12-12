import { ChangeDetectionStrategy, Component, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { RoadmapPhase } from './roadmap-data';

/** Which kind of lesson page links back to the roadmap. */
export type LessonKind = 'concept' | 'design';

const BASE_PATH: Record<LessonKind, string> = {
  concept: '/core-concepts',
  design: '/system-design',
};

/** One roadmap topic that sends the learner to a lesson. */
export interface RoadmapPlacement {
  phaseNumber: number;
  phaseTitle: string;
  topicId: string;
  topicTitle: string;
}

/** Roadmap topics whose study links point at this concept or case study, in roadmap order. */
export function roadmapPlacements(
  phases: readonly RoadmapPhase[],
  kind: LessonKind,
  lessonId: string,
): RoadmapPlacement[] {
  const base = BASE_PATH[kind];
  return phases.flatMap((phase) =>
    phase.topics
      .filter((t) => t.study?.some((s) => s.link[0] === base && s.link[1] === lessonId))
      .map((t) => ({
        phaseNumber: phase.number,
        phaseTitle: phase.shortTitle,
        topicId: t.id,
        topicTitle: t.title,
      })),
  );
}

/**
 * "On the roadmap" strip for a concept or case study page: where this lesson sits in the learning
 * path, linking to the topic on the roadmap. The roadmap data loads lazily, so lesson pages don't
 * carry it in their own bundle.
 */
@Component({
  selector: 'app-roadmap-placement',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    @let places = placements.value() ?? [];
    @if (places.length) {
      <nav class="rp" aria-label="Where this fits on the roadmap">
        <span class="rp-label"><i class="ti ti-route" aria-hidden="true"></i> On the roadmap</span>
        @for (p of places; track p.topicId) {
          <a
            class="rp-link"
            routerLink="/roadmap"
            [queryParams]="{ topic: p.topicId }"
            [title]="'Phase ' + p.phaseNumber + ': ' + p.phaseTitle"
          >
            <span class="rp-phase">Phase {{ p.phaseNumber }}</span>
            {{ p.topicTitle }}
          </a>
        }
      </nav>
    }
  `,
  styles: `
    .rp {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px 8px;
      margin-top: 12px;
    }
    .rp-label {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font: 700 0.64rem var(--font-mono);
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: var(--color-text-subtle);
    }
    .rp-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px 3px 4px;
      border: 1px solid var(--color-border);
      border-radius: 999px;
      font: 500 0.76rem var(--font-sans);
      color: var(--color-text-secondary);
      text-decoration: none;
      transition:
        border-color 0.15s,
        color 0.15s;
    }
    .rp-link:hover,
    .rp-link:focus-visible {
      border-color: var(--color-border-strong);
      color: var(--color-text-primary);
    }
    .rp-phase {
      padding: 1px 7px;
      border-radius: 999px;
      background: rgb(var(--c-indigo) / 0.14);
      font: 700 0.66rem var(--font-mono);
      color: var(--t-indigo-300);
    }
  `,
})
export class RoadmapPlacementStrip {
  readonly kind = input.required<LessonKind>();
  readonly lessonId = input.required<string>();

  protected readonly placements = resource({
    params: () => ({ kind: this.kind(), id: this.lessonId() }),
    loader: async ({ params }) => {
      const { ROADMAP_PHASES } = await import('./roadmap-data');
      return roadmapPlacements(ROADMAP_PHASES, params.kind, params.id);
    },
  });
}
