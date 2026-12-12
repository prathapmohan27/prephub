import { Injectable, signal } from '@angular/core';
import { readStringList, writeJson } from '@core/storage/storage';
import { Review, ReviewRating, readReviews, recordReview } from './reviews';

/** Storage keys; `prep_` keys are included in Back up / Restore. */
export const PREPARED_KEY = 'prep_prepared';
export const STARRED_KEY = 'prep_starred';

/**
 * Practice progress for interview questions: mastered, starred and the last self-rating per
 * question, all keyed by stable question id and saved to localStorage.
 *
 * Provided by the Q&A page, so the page and Mock Me (its child) share one copy. Not a root
 * singleton: Home and Daily Learning read the same keys when they open, so they always see the
 * latest saved state without subscribing to this store.
 */
@Injectable()
export class ProgressStore {
  private readonly preparedIds = signal<Set<string>>(new Set(readStringList(PREPARED_KEY)));
  private readonly starredIds = signal<Set<string>>(new Set(readStringList(STARRED_KEY)));
  private readonly reviewMap = signal<Record<string, Review>>(readReviews());

  /** Mastered question ids (every track). */
  readonly prepared = this.preparedIds.asReadonly();
  /** Starred question ids (every track). */
  readonly starred = this.starredIds.asReadonly();
  /** Last self-rating per question. */
  readonly reviews = this.reviewMap.asReadonly();

  togglePrepared(id: string) {
    this.setPrepared(id, !this.preparedIds().has(id));
  }

  setPrepared(id: string, prepared: boolean) {
    if (this.preparedIds().has(id) === prepared) return;
    this.preparedIds.set(toggled(this.preparedIds(), id, prepared));
    writeJson(PREPARED_KEY, [...this.preparedIds()]);
  }

  toggleStarred(id: string) {
    const starred = !this.starredIds().has(id);
    this.starredIds.set(toggled(this.starredIds(), id, starred));
    writeJson(STARRED_KEY, [...this.starredIds()]);
  }

  starAll(ids: readonly string[]) {
    const updated = new Set(this.starredIds());
    ids.forEach((id) => updated.add(id));
    this.starredIds.set(updated);
    writeJson(STARRED_KEY, [...updated]);
  }

  /**
   * Records a self-rating. The same rule everywhere (reader and Mock Me): Nailed it masters the
   * question, Blanked un-masters it, Shaky leaves mastery as it is.
   */
  rate(id: string, rating: ReviewRating) {
    this.reviewMap.set(recordReview(id, rating));
    if (rating === 'nailed') this.setPrepared(id, true);
    if (rating === 'blanked') this.setPrepared(id, false);
  }

  lastRating(id: string): ReviewRating | null {
    return this.reviewMap()[id]?.r ?? null;
  }

  /**
   * The rating shown in the reader, kept consistent with the mastered flag: a mastered question
   * shows "Nailed it" (or "Shaky" if rated so since), and an unmastered one never shows "Nailed it".
   */
  ratingOf(id: string): ReviewRating | null {
    const r = this.lastRating(id);
    if (this.preparedIds().has(id)) return r === 'shaky' ? 'shaky' : 'nailed';
    return r === 'nailed' ? null : r;
  }
}

function toggled(set: Set<string>, id: string, on: boolean): Set<string> {
  const next = new Set(set);
  if (on) next.add(id);
  else next.delete(id);
  return next;
}
