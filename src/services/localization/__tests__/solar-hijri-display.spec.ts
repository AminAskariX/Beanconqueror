import { formatSolarHijriDisplay } from '../solar-hijri-date';

describe('Solar Hijri date cards', () => {
  const date = new Date('2024-03-20T12:00:00Z');

  it('formats all supported full date patterns consistently', () => {
    for (const pattern of ['DD.MM.YYYY', 'DD/MM/YYYY', 'MM-DD-YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD', 'YYYY/MM/DD']) {
      expect(formatSolarHijriDisplay(date, pattern, 'UTC')).toBe('۱۴۰۳/۰۱/۰۱');
    }
  });

  it('renders the day, month and year of a split date card', () => {
    expect(formatSolarHijriDisplay(date, 'DD', 'UTC')).toBe('۰۱');
    expect(formatSolarHijriDisplay(date, 'MMMM', 'UTC')).toBe('فروردین');
    expect(formatSolarHijriDisplay(date, 'YYYY', 'UTC')).toBe('۱۴۰۳');
  });

  it('does not convert timers or unsupported formats', () => {
    expect(formatSolarHijriDisplay(date, 'HH:mm', 'UTC')).toBeNull();
    expect(formatSolarHijriDisplay(date, 'unsupported', 'UTC')).toBeNull();
  });

  it('falls back for an invalid date', () => {
    expect(formatSolarHijriDisplay(new Date(NaN), 'YYYY/MM/DD')).toBeNull();
  });
});
