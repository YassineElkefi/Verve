export interface ReviewDayRange {
  start: string;
  end: string;
}

export function getReviewDayRange(nowMs = Date.now()): ReviewDayRange {
  const start = new Date(nowMs);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start: start.toISOString(), end: end.toISOString() };
}
