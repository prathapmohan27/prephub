import { reviewStatus } from './answer';

describe('reviewStatus', () => {
  const now = new Date(2026, 11, 12); // 12 Dec 2026, local time

  it('treats a missing or malformed date as not yet reviewed', () => {
    expect(reviewStatus(undefined, now).state).toBe('unreviewed');
    expect(reviewStatus('', now).state).toBe('unreviewed');
    expect(reviewStatus('soon', now).state).toBe('unreviewed');
    expect(reviewStatus(undefined, now).text).toBe('Not yet reviewed');
  });

  it('shows a recent review as reviewed, on the stored calendar day', () => {
    const r = reviewStatus('2026-06-01', now);
    expect(r.state).toBe('reviewed');
    expect(r.text).toContain('2026');
    expect(r.text).toMatch(/\b1\b/); // the day doesn't shift with the time zone
  });

  it('flags a review older than a year as possibly out of date', () => {
    expect(reviewStatus('2025-12-12', now).state).toBe('reviewed');
    const r = reviewStatus('2025-12-01', now);
    expect(r.state).toBe('stale');
    expect(r.text).toContain('may be out of date');
  });
});
