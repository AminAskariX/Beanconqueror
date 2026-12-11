/**
 * Format a Gregorian instant for display using the Solar Hijri calendar.
 * The input Date, stored timestamps, ISO exports and date calculations are
 * unchanged. The caller must explicitly opt in and choose a display timezone.
 */
export function formatSolarHijriDate(
  date: Date,
  options: { timeZone?: string; includeTime?: boolean; latinDigits?: boolean } = {},
): string | null {
  if (!Number.isFinite(date.getTime())) {
    return null;
  }
  try {
    const formatter = new Intl.DateTimeFormat('fa-IR', {
      calendar: 'persian',
      numberingSystem: options.latinDigits ? 'latn' : 'arabext',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      ...(options.includeTime
        ? { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' as const }
        : {}),
      ...(options.timeZone ? { timeZone: options.timeZone } : {}),
    });
    if (formatter.resolvedOptions().calendar !== 'persian') {
      return null;
    }
    const parts = formatter.formatToParts(date);
    const part = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((entry) => entry.type === type)?.value;
    const year = part('year');
    const month = part('month');
    const day = part('day');
    if (!year || !month || !day) {
      return null;
    }
    const formattedDate = [year, month, day].join('/');
    if (!options.includeTime) {
      return formattedDate;
    }
    const hour = part('hour');
    const minute = part('minute');
    const second = part('second');
    return hour && minute && second
      ? `${formattedDate}, ${hour}:${minute}:${second}`
      : null;
  } catch {
    return null;
  }
}
