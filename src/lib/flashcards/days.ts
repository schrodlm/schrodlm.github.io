// Calendar days in my local time. A day is 23 or 25 hours long when the clocks change, so days
// are counted on the calendar and never by adding hours.

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** The start of the day that many days after the given one. */
export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** A number that two moments share exactly when they fall on the same day. */
export function dayKey(date: Date): number {
  return startOfDay(date).getTime();
}
