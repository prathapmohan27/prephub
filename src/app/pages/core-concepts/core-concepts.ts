import { Component, signal, computed, inject, input, effect } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FlowDiagram } from '@shared/ui/flow-diagram/flow-diagram';
import { CoreConceptsService } from '@features/core-concepts/core-concepts.service';
import { CoreConcept, CONCEPT_PATH_LABELS } from '@features/core-concepts/core-concepts-data';
import { CalloutVariant } from '@shared/models/content-model';

const CALLOUT_ICONS: Record<CalloutVariant, string> = {
  info: 'ti-info-circle',
  tip: 'ti-bulb',
  warning: 'ti-alert-triangle',
  important: 'ti-flame',
};

import { MatButton } from '@angular/material/button';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { difficultyTone } from '@shared/utils/difficulty';
import { RoadmapPlacementStrip } from '@features/roadmap/roadmap-placement';

@Component({
  selector: 'app-core-concepts',
  imports: [
    RouterLink,
    FlowDiagram,
    MatButton,
    MatProgressBar,
    MatProgressSpinner,
    RoadmapPlacementStrip,
  ],
  template: `
    <div class="cc-shell">
      <div class="cc-glow"></div>

      <div class="cc-wrapper">
        <!-- ── Top bar ────────────────────────────────────────────────── -->
        <div class="cc-topbar">
          @if (ccService.overallRead().total > 0) {
            <div class="overall-badge">
              <i class="ti ti-checklist" style="font-size:13px"></i>
              {{ ccService.overallRead().read }} / {{ ccService.overallRead().total }} sections read
              &nbsp;·&nbsp; {{ ccService.overallRead().percent }}%
            </div>
          }
        </div>

        <!-- ════════════════ LIST VIEW ════════════════ -->
        @if (view() === 'list') {
          <div class="animate-in">
            <!-- Page header -->
            <div class="cc-page-header">
              <div class="cc-page-icon"><i class="ti ti-bulb"></i></div>
              <h1 class="cc-page-title">Core Concepts</h1>
              <p class="cc-page-sub">
                Explainers for how things work: the Internet, DNS, browsers, HTTP, APIs, backends,
                databases, file storage, caching, scaling, message queues, capacity estimation and
                AI building blocks. Read them when the Roadmap points you here, or on their own to
                fill a gap.
              </p>
            </div>

            <a class="path-banner" routerLink="/roadmap">
              <i class="ti ti-route path-banner-icon" aria-hidden="true"></i>
              <span class="path-banner-text">
                <strong>Concepts explain how each building block works.</strong>
                <span
                  >New to system design? Start with the Roadmap: it tells you what to learn in order
                  and links here when you need each page.</span
                >
              </span>
              <i class="ti ti-arrow-right" aria-hidden="true"></i>
            </a>

            <!-- Mental Model Path -->
            <div class="mental-model-path-card">
              <div class="mental-model-title">
                <i class="ti ti-route" style="color:#f59e0b"></i>
                <span>Suggested reading order</span>
              </div>
              <div class="learning-path">
                @for (step of learningPath; track step.id; let i = $index) {
                  <span class="path-step" [class.path-step--done]="isMilestoneComplete(step.id)">{{
                    step.label
                  }}</span>
                  @if (i < learningPath.length - 1) {
                    <i class="ti ti-chevron-right path-arrow"></i>
                  }
                }
              </div>
            </div>

            <!-- Concepts grid -->
            <div class="concepts-grid">
              @for (concept of ccService.concepts; track concept.id; let i = $index) {
                <button
                  class="concept-card"
                  [style.--card-glow]="concept.accentGlow"
                  (click)="openConcept(concept)"
                  [id]="'concept-card-' + concept.id"
                >
                  <div class="concept-card-top">
                    <div
                      class="concept-icon-lg"
                      [style.background]="concept.color + '20'"
                      [style.color]="concept.color"
                    >
                      <span class="concept-emoji">{{ concept.emoji }}</span>
                    </div>
                    <span class="concept-number">Concept {{ i + 1 }}</span>
                  </div>

                  <div>
                    <p class="concept-title">{{ concept.title }}</p>
                    <p class="concept-tagline">{{ concept.tagline }}</p>
                  </div>

                  <div class="concept-tags">
                    @for (tag of concept.tags.slice(0, 4); track tag) {
                      <span class="badge badge-s concept-tag">{{ tag }}</span>
                    }
                  </div>

                  <div class="concept-footer">
                    <span
                      class="badge concept-difficulty"
                      [attr.data-tone]="difficultyTone(concept.difficulty)"
                      >{{ concept.difficulty }}</span
                    >

                    <span class="concept-time">
                      <i class="ti ti-clock" style="font-size:11px"></i>
                      {{ concept.estimatedTime }}
                    </span>

                    <!-- Progress ring -->
                    <div class="concept-progress-ring" aria-hidden="true">
                      <span class="concept-progress-label"
                        >{{ conceptProgressPct(concept.id) }}%</span
                      >
                      <mat-progress-spinner
                        mode="determinate"
                        [diameter]="32"
                        [strokeWidth]="3"
                        [value]="conceptProgressPct(concept.id)"
                        [style.--mat-progress-spinner-active-indicator-color]="concept.color"
                      />
                    </div>
                  </div>
                </button>
              }
            </div>
          </div>
        }

        <!-- ════════════════ DETAIL VIEW ════════════════ -->
        @if (view() === 'detail' && activeConcept()) {
          <div class="animate-in">
            <!-- Detail header -->
            <div class="detail-header">
              <div class="detail-breadcrumb">
                <a
                  matButton
                  data-tone="neutral"
                  routerLink="/core-concepts"
                  class="btn-xs btn-breadcrumb-back"
                >
                  <i matButtonIcon class="ti ti-chevron-left"></i>
                  All Concepts
                </a>
                <i class="ti ti-slash" style="font-size:9px"></i>
                <span [style.color]="activeConcept()!.color">
                  {{ activeConcept()!.emoji }} {{ activeConcept()!.title }}
                </span>
              </div>

              <div class="detail-title-row">
                <h2 class="detail-concept-title">{{ activeConcept()!.title }}</h2>
              </div>

              <div class="detail-meta">
                <span
                  class="badge concept-difficulty"
                  [attr.data-tone]="difficultyTone(activeConcept()!.difficulty)"
                  >{{ activeConcept()!.difficulty }}</span
                >

                <span class="concept-time">
                  <i class="ti ti-clock" style="font-size:11px"></i>
                  {{ activeConcept()!.estimatedTime }}
                </span>

                <span class="sections-count-label">
                  {{ conceptProgress().read }}/{{ conceptProgress().total }} sections read
                </span>
              </div>

              <app-roadmap-placement kind="concept" [lessonId]="activeConcept()!.id" />
            </div>

            <!-- Two-column layout -->
            <div class="detail-layout">
              <!-- LEFT: section navigator -->
              <aside class="detail-sidebar" [class.detail-sidebar--open]="sectionsOpen()">
                <!-- Phones: the section list folds into this row so the lesson starts on screen -->
                <button
                  type="button"
                  class="sections-toggle"
                  aria-controls="lesson-sections"
                  [attr.aria-expanded]="sectionsOpen()"
                  (click)="sectionsOpen.set(!sectionsOpen())"
                >
                  <span class="sections-toggle-count"
                    >Section {{ activeSectionIdx() + 1 }} of
                    {{ activeConcept()!.sections.length }}</span
                  >
                  <span class="sections-toggle-title">{{ activeSection()?.title }}</span>
                  <i class="ti ti-chevron-down sections-toggle-chevron" aria-hidden="true"></i>
                </button>
                <div class="detail-sidebar-panel">
                  <div class="sidebar-concept-header">
                    <div
                      class="sidebar-concept-icon"
                      [style.background]="activeConcept()!.color + '20'"
                      [style.color]="activeConcept()!.color"
                    >
                      <span>{{ activeConcept()!.emoji }}</span>
                    </div>
                    <span class="sidebar-concept-title">Sections</span>
                  </div>

                  <mat-progress-bar
                    mode="determinate"
                    class="progress-xs sidebar-progress-bar"
                    aria-label="Sections read"
                    [value]="conceptProgress().percent"
                  ></mat-progress-bar>

                  <nav id="lesson-sections" class="section-nav-list" aria-label="Sections">
                    @for (sec of activeConcept()!.sections; track sec.id; let i = $index) {
                      <button
                        class="section-nav-btn"
                        [class.section-nav-btn--active]="activeSectionIdx() === i"
                        [class.section-nav-btn--read]="
                          isSectionRead(sec.id) && activeSectionIdx() !== i
                        "
                        (click)="goToSection(i)"
                        [id]="'sec-nav-' + sec.id"
                      >
                        <i [class]="'ti ' + sec.icon + ' section-nav-icon'"></i>
                        <span class="section-nav-text"> {{ i + 1 }}. {{ sec.title }} </span>
                        @if (isSectionRead(sec.id)) {
                          <i class="ti ti-check section-nav-check"></i>
                        }
                      </button>
                    }
                  </nav>
                </div>

                <!-- Mark all read -->
                <button
                  matButton="tonal"
                  data-tone="neutral"
                  type="button"
                  class="btn-mark-all"
                  id="btn-mark-all-read"
                  (click)="markAllRead()"
                >
                  <i matButtonIcon class="ti ti-checks"></i>
                  Mark All Read
                </button>
              </aside>

              <!-- RIGHT: section content -->
              <main class="detail-main">
                @if (activeSection(); as sec) {
                  <div class="section-view animate-in" [attr.key]="sec.id">
                    <!-- Section top bar -->
                    <div class="section-top-bar">
                      <div class="section-title-group">
                        <div class="section-icon-sm">
                          <i [class]="'ti ' + sec.icon"></i>
                        </div>
                        <span class="section-title">{{ sec.title }}</span>
                        <span class="section-counter">
                          {{ activeSectionIdx() + 1 }} / {{ activeConcept()!.sections.length }}
                        </span>
                      </div>

                      <div class="section-actions">
                        <button
                          matButton="tonal"
                          type="button"
                          [attr.data-tone]="isSectionRead(sec.id) ? 'positive' : 'neutral'"
                          [attr.aria-pressed]="isSectionRead(sec.id)"
                          [id]="'btn-toggle-' + sec.id"
                          (click)="toggleRead(sec.id)"
                        >
                          <i
                            matButtonIcon
                            [class]="
                              'ti ' + (isSectionRead(sec.id) ? 'ti-circle-check' : 'ti-book')
                            "
                          ></i>
                          {{ isSectionRead(sec.id) ? 'Marked as Read' : 'Mark as Read' }}
                        </button>
                      </div>
                    </div>

                    <!-- Content blocks -->
                    <div class="section-body">
                      @for (block of sec.blocks; track $index) {
                        <div class="content-block">
                          @if (block.type === 'heading2') {
                            <h3 class="block-h2">{{ block.text }}</h3>
                          }

                          @if (block.type === 'heading3') {
                            <h4 class="block-h3">{{ block.text }}</h4>
                          }

                          @if (block.type === 'paragraph') {
                            <p class="block-p">{{ block.text }}</p>
                          }

                          @if (block.type === 'bullets' && block.items) {
                            <ul class="block-bullets">
                              @for (item of block.items; track item) {
                                <li>{{ item }}</li>
                              }
                            </ul>
                          }

                          @if (block.type === 'numbered' && block.items) {
                            <ol class="block-numbered">
                              @for (item of block.items; track item) {
                                <li>{{ item }}</li>
                              }
                            </ol>
                          }

                          @if (block.type === 'code' && block.code) {
                            <div class="block-code">
                              <code>{{ block.code }}</code>
                            </div>
                          }

                          @if (block.type === 'flow' && block.code) {
                            @defer (on viewport; prefetch on idle) {
                              <app-flow-diagram
                                [code]="block.code"
                                [title]="block.title"
                                [caption]="block.text"
                              />
                            } @placeholder {
                              <div class="defer-diagram" aria-hidden="true"></div>
                            }
                          }

                          @if (block.type === 'divider') {
                            <div class="block-divider"></div>
                          }

                          @if (block.type === 'callout') {
                            <div
                              class="block-callout"
                              [class.callout-info]="block.variant === 'info'"
                              [class.callout-tip]="block.variant === 'tip'"
                              [class.callout-warning]="block.variant === 'warning'"
                              [class.callout-important]="block.variant === 'important'"
                            >
                              <i
                                class="ti section-nav-icon callout-icon"
                                [class]="'ti ' + calloutIcon(block.variant)"
                              ></i>
                              <span class="callout-text">{{ block.text }}</span>
                            </div>
                          }

                          @if (block.type === 'diagram' && block.diagram; as d) {
                            <div class="block-diagram">
                              <div class="diagram-banner">
                                <div class="diagram-banner-left">
                                  <div class="diagram-icon-glow">
                                    <i class="ti ti-topology-star"></i>
                                  </div>
                                  <div>
                                    <div class="diagram-tag">
                                      Visual Architecture & Flow Diagram
                                    </div>
                                    <h4 class="diagram-title">{{ d.title }}</h4>
                                    <p class="diagram-subtitle">{{ d.subtitle }}</p>
                                  </div>
                                </div>
                                @if (d.rawSpec) {
                                  <button
                                    matButton="tonal"
                                    data-tone="neutral"
                                    class="btn-xs"
                                    type="button"
                                    [attr.aria-expanded]="isRawSpecExpanded(d.id)"
                                    [id]="'btn-spec-' + d.id"
                                    (click)="toggleRawSpec(d.id)"
                                  >
                                    <i
                                      matButtonIcon
                                      [class]="
                                        'ti ' +
                                        (isRawSpecExpanded(d.id)
                                          ? 'ti-layout-grid'
                                          : 'ti-terminal-2')
                                      "
                                    ></i>
                                    {{
                                      isRawSpecExpanded(d.id)
                                        ? 'Hide ASCII Spec'
                                        : 'View ASCII Spec'
                                    }}
                                  </button>
                                }
                              </div>

                              <!-- Visual Node Sequence Flow -->
                              <div class="diagram-flow">
                                @for (node of d.nodes; track node.id; let idx = $index) {
                                  <div class="flow-node-card" [attr.data-type]="node.type">
                                    <div class="flow-node-header">
                                      <div class="flow-node-icon" [attr.data-type]="node.type">
                                        <i [class]="'ti ' + node.icon"></i>
                                      </div>
                                      <div class="flow-node-title-group">
                                        <div class="flow-node-badges">
                                          <span
                                            class="flow-node-type"
                                            [attr.data-type]="node.type"
                                            >{{ node.badge || node.type }}</span
                                          >
                                          @if (node.protocol) {
                                            <span class="flow-node-protocol">{{
                                              node.protocol
                                            }}</span>
                                          }
                                        </div>
                                        <h5 class="flow-node-name">{{ node.name }}</h5>
                                      </div>
                                      <span class="flow-step-badge">Step {{ idx + 1 }}</span>
                                    </div>

                                    <p class="flow-node-subtitle">{{ node.subtitle }}</p>

                                    @if (node.details && node.details.length > 0) {
                                      <ul class="flow-node-bullets">
                                        @for (detail of node.details; track detail) {
                                          <li>{{ detail }}</li>
                                        }
                                      </ul>
                                    }
                                  </div>

                                  @if (idx < d.nodes.length - 1) {
                                    <div class="flow-connector">
                                      <div class="flow-connector-line"></div>
                                      <div class="flow-connector-pill">
                                        <i
                                          class="ti ti-arrow-down-circle-filled connector-arrow"
                                        ></i>
                                        @if (d.connections && d.connections[idx]) {
                                          <span class="flow-connector-label">{{
                                            d.connections[idx].label
                                          }}</span>
                                          @if (d.connections[idx].protocol) {
                                            <span class="flow-connector-proto">{{
                                              d.connections[idx].protocol
                                            }}</span>
                                          }
                                        }
                                      </div>
                                      <div class="flow-connector-line"></div>
                                    </div>
                                  }
                                }
                              </div>

                              <!-- Key Takeaways -->
                              @if (d.keyTakeaways && d.keyTakeaways.length > 0) {
                                <div class="diagram-takeaways">
                                  <div class="takeaways-header">
                                    <i class="ti ti-sparkles" style="color: var(--t-amber-400)"></i>
                                    <span>Architecture & Engineering Insights</span>
                                  </div>
                                  <ul class="takeaways-bullets">
                                    @for (tip of d.keyTakeaways; track tip) {
                                      <li>{{ tip }}</li>
                                    }
                                  </ul>
                                </div>
                              }

                              <!-- Raw Spec View -->
                              @if (d.rawSpec && isRawSpecExpanded(d.id)) {
                                <div class="diagram-raw-spec animate-in">
                                  <div class="spec-header">
                                    <i class="ti ti-terminal-2"></i>
                                    <span>Technical Architecture Specification & ASCII Flow</span>
                                  </div>
                                  <pre class="spec-pre"><code>{{ d.rawSpec }}</code></pre>
                                </div>
                              }
                            </div>
                          }
                        </div>
                      }
                    </div>

                    <!-- Prev / Next navigation -->
                    <div class="section-nav-row">
                      <button
                        matButton="tonal"
                        data-tone="neutral"
                        type="button"
                        [disabled]="activeSectionIdx() === 0"
                        (click)="prevSection()"
                        id="btn-prev-section"
                      >
                        <i matButtonIcon class="ti ti-chevron-left"></i>
                        Previous
                      </button>

                      <span class="section-nav-center">
                        {{ activeSectionIdx() + 1 }} / {{ activeConcept()!.sections.length }}
                      </span>

                      <button
                        matButton="tonal"
                        data-tone="neutral"
                        type="button"
                        [disabled]="activeSectionIdx() === activeConcept()!.sections.length - 1"
                        (click)="nextSection()"
                        id="btn-next-section"
                      >
                        Next
                        <i matButtonIcon iconPositionEnd class="ti ti-chevron-right"></i>
                      </button>
                    </div>
                  </div>
                }
              </main>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './core-concepts.css',
})
export class CoreConcepts {
  protected readonly difficultyTone = difficultyTone;

  protected ccService = inject(CoreConceptsService);

  // ── Signals ──────────────────────────────────────────────────────────────
  private router = inject(Router);

  // ── Route state (bound from URL via withComponentInputBinding) ───────────
  /** Route param: /core-concepts/:conceptId */
  readonly conceptId = input<string>();
  /** Query param: ?section=<sectionId> */
  readonly section = input<string>();

  activeConcept = computed(() => {
    const id = this.conceptId();
    return id ? (this.ccService.getConcept(id) ?? null) : null;
  });

  /** Phones only: whether the folded section list is open. */
  sectionsOpen = signal(false);

  view = computed(() => (this.activeConcept() ? 'detail' : 'list'));

  activeSectionIdx = computed(() => {
    const item = this.activeConcept();
    const secId = this.section();
    if (!item || !secId) return 0;
    return Math.max(
      0,
      item.sections.findIndex((s) => s.id === secId),
    );
  });

  constructor() {
    // Unknown id in the URL → fall back to the list instead of a blank page
    effect(() => {
      if (this.conceptId() && !this.activeConcept()) {
        this.router.navigate(['/core-concepts'], { replaceUrl: true });
      }
    });
  }

  activeSection = computed(() => {
    const c = this.activeConcept();
    const idx = this.activeSectionIdx();
    return c?.sections[idx] ?? null;
  });

  conceptProgress = computed(() => {
    const c = this.activeConcept();
    return c ? this.ccService.conceptProgress(c.id) : { total: 0, read: 0, percent: 0 };
  });

  // ── Mental Model Learning Path ────────────────────────────────────────────
  /** One step per lesson, in lesson order. */
  learningPath = this.ccService.concepts.map((l) => ({
    id: l.id,
    label: CONCEPT_PATH_LABELS[l.id] ?? l.title,
  }));

  calloutIconMap = CALLOUT_ICONS;

  // ── Navigation (URL-driven so back/forward, refresh and deep links work) ─
  openConcept(concept: CoreConcept) {
    this.router.navigate(['/core-concepts', concept.id]);
  }

  goToSection(idx: number) {
    this.sectionsOpen.set(false);
    const sec = this.activeConcept()?.sections[idx];
    if (!sec) return;
    // replaceUrl: stepping through sections shouldn't flood browser history
    this.router.navigate([], { queryParams: { section: sec.id }, replaceUrl: true });
  }

  prevSection() {
    this.goToSection(this.activeSectionIdx() - 1);
  }

  nextSection() {
    const item = this.activeConcept();
    const sec = this.activeSection();
    // Auto-mark current section as read on Next
    if (item && sec && !this.isSectionRead(sec.id)) {
      this.ccService.toggleSection(item.id, sec.id);
    }
    this.goToSection(this.activeSectionIdx() + 1);
  }

  // ── Progress ──────────────────────────────────────────────────────────────
  isSectionRead(sectionId: string): boolean {
    const concept = this.activeConcept();
    return concept ? this.ccService.isSectionRead(concept.id, sectionId) : false;
  }

  toggleRead(sectionId: string) {
    const concept = this.activeConcept();
    if (concept) this.ccService.toggleSection(concept.id, sectionId);
  }

  markAllRead() {
    const concept = this.activeConcept();
    if (concept) this.ccService.markAllRead(concept.id);
  }

  // ── Grid helpers ──────────────────────────────────────────────────────────
  conceptProgressPct(conceptId: string): number {
    return this.ccService.conceptProgress(conceptId).percent;
  }

  /** SVG circle circumference = 2π × 14 ≈ 87.96; offset controls filled arc */

  isMilestoneComplete(id: string): boolean {
    return this.ccService.conceptProgress(id).percent === 100;
  }

  calloutIcon(variant: CalloutVariant | undefined): string {
    return variant ? CALLOUT_ICONS[variant] : 'ti-info-circle';
  }

  // ── Technical Spec Toggle ────────────────────────────────────────────────
  rawSpecExpanded = signal<Record<string, boolean>>({});

  toggleRawSpec(diagramId: string) {
    const current = this.rawSpecExpanded();
    this.rawSpecExpanded.set({
      ...current,
      [diagramId]: !current[diagramId],
    });
  }

  isRawSpecExpanded(diagramId: string): boolean {
    return !!this.rawSpecExpanded()[diagramId];
  }
}
