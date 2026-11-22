/**
 * Tone for a lesson's difficulty badge (`<span class="badge" [attr.data-tone]>`).
 * Shared by Core Concepts and System Design so the same level always has the same colour.
 */
const DIFFICULTY_TONE: Record<string, string> = {
  Beginner: 'positive',
  Foundational: 'info',
  Intermediate: 'warning',
  Advanced: 'negative',
};

export function difficultyTone(difficulty: string): string {
  return DIFFICULTY_TONE[difficulty] ?? 'neutral';
}
