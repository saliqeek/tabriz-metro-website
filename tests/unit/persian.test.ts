import { describe, expect, it } from 'vitest';
import { normalizeForSearch, searchMatches, toPersianDigits, toLatinDigits, localizeDigits } from '../../src/utils/persian';

describe('digits', () => {
  it('converts Persian and Arabic digits to Latin', () => {
    expect(toLatinDigits('۱۲۳۴۵۶۷۸۹۰')).toBe('1234567890');
    expect(toLatinDigits('١٢٣')).toBe('123');
  });
  it('converts Latin digits to Persian', () => {
    expect(toPersianDigits('05:55')).toBe('۰۵:۵۵');
    expect(localizeDigits('08:12', true)).toBe('۰۸:۱۲');
    expect(localizeDigits('08:12', false)).toBe('08:12');
  });
});

describe('search normalization', () => {
  it('normalizes Arabic yeh/kaf and ZWNJ', () => {
    expect(normalizeForSearch('ميدان')).toBe(normalizeForSearch('میدان'));
    expect(normalizeForSearch('كهن')).toBe(normalizeForSearch('کهن'));
    // ZWNJ is dropped, so the half-space form equals the joined form
    expect(normalizeForSearch('ائل‌گلی')).toBe('ایلگلی');
    expect(searchMatches('ائل‌گلی', 'ایل گلی')).toBe(true);
  });
  it('matches Persian and English queries', () => {
    expect(searchMatches('میدان ساعت', 'ميدان ساعت')).toBe(true);
    expect(searchMatches('میدان ساعت', 'میدانساعت')).toBe(true);
    expect(searchMatches('Salar Melli (Qotb)', 'salar')).toBe(true);
    expect(searchMatches('ایستگاه نور', '')).toBe(true);
    expect(searchMatches('دانشگاه', 'لاله')).toBe(false);
  });
});
