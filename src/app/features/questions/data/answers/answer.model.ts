import type { ContentBlock } from '@shared/models/content-model';

/**
 * A model answer for one interview question.
 *
 * - `summary`: the 1–3 sentence answer you'd say first in an interview.
 * - `details`: the full explanation, using the same blocks as lessons
 *   (paragraph, heading3, bullets, numbered, code, callout, flow, divider).
 * - `reviewedAt`: the date (YYYY-MM-DD) someone last checked this answer against current docs and
 *   behaviour. Set it only after an actual review; leave it unset otherwise, and the answer shows
 *   as "Not yet reviewed".
 * - `sources`: 1–2 authoritative references (official docs first) that back the answer. Every URL
 *   must be https and must have been opened and confirmed to cover the topic.
 */
export interface QuestionAnswer {
  summary: string;
  details: ContentBlock[];
  reviewedAt?: string;
  sources?: AnswerSource[];
}

/** A reference that backs an answer. `label` names the page, e.g. "Angular docs: Effects". */
export interface AnswerSource {
  label: string;
  url: string;
}

/** Answers for one category, keyed by the question's stable id from `question.ts`. */
export type AnswerMap = Record<string, QuestionAnswer>;
