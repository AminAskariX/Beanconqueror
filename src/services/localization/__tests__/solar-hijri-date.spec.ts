import { formatSolarHijriDate } from '../solar-hijri-date';

describe('Solar Hijri date display', () => {
  const utc = { timeZone: 'UTC', latinDigits: true };

  it('formats Nowruz and the preceding day', () => {
    expect(formatSolarHijriDate(new Date('2024-03-20T12:00:00Z'), utc)).toBe('1403/01/01');
    expect(formatSolarHijriDate(new Date('2024-03-19T12:00:00Z'), utc)).toBe('1402/12/29');
  });

  it('supports Persian digits and time without changing the instant', () => {
    const date = new Date('2024-03-20T00:01:02Z');
    expect(formatSolarHijriDate(date, { timeZone: 'UTC', includeTime: true })).toBe('۱۴۰۳/۰۱/۰۱, ۰۰:۰۱:۰۲');
    expect(date.toISOString()).toBe('2024-03-20T00:01:02.000Z');
  });

  it('honors the display timezone', () => {
    const date = new Date('2024-03-19T21:00:00Z');
    expect(formatSolarHijriDate(date, utc)).toBe('1402/12/29');
    expect(formatSolarHijriDate(date, { ...utc, timeZone: 'Asia/Tehran' })).toBe('1403/01/01');
  });

  it('returns null for invalid dates and unsupported timezones', () => {
    expect(formatSolarHijriDate(new Date(NaN), utc)).toBeNull();
    expect(formatSolarHijriDate(new Date(), { timeZone: 'Invalid/Timezone' })).toBeNull();
  });
});
