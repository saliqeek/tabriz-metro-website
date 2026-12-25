/**
 * Persian text helpers, ported from the Android app (lib/core/utils/persian.dart)
 * so website search and digits behave the same way as in the app.
 */

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toPersianDigits(input: string): string {
  return input.replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]!);
}

export function toLatinDigits(input: string): string {
  let out = input;
  for (let i = 0; i < 10; i++) {
    out = out.replaceAll(FA_DIGITS[i]!, String(i)).replaceAll(AR_DIGITS[i]!, String(i));
  }
  return out;
}

export function localizeDigits(input: string, persian: boolean): string {
  return persian ? toPersianDigits(input) : toLatinDigits(input);
}

const NORMALIZE_MAP: Record<string, string> = {
  'ي': 'ی',
  'ى': 'ی',
  'ئ': 'ی',
  'ك': 'ک',
  'ة': 'ه',
  'ۀ': 'ه',
  'أ': 'ا',
  'إ': 'ا',
  'آ': 'ا',
  'ٱ': 'ا',
  'ؤ': 'و',
};

/** Normalizes Persian/Arabic text for search (ي/ی, ك/ک, ZWNJ, digits, case). */
export function normalizeForSearch(input: string): string {
  let s = toLatinDigits(input).toLowerCase();
  for (const [k, v] of Object.entries(NORMALIZE_MAP)) {
    s = s.replaceAll(k, v);
  }
  // ZWNJ (U+200C), ZWJ (U+200D), tatweel and Arabic diacritics.
  s = s.replace(/[\u200C\u200D\u0640\u064B-\u065F\u0670]/g, '');
  s = s.replace(/[\s\-_.,()]+/g, ' ').trim();
  return s;
}

/** True when query matches candidate after normalization. Whitespace is ignored. */
export function searchMatches(candidate: string, query: string): boolean {
  const q = normalizeForSearch(query).replaceAll(' ', '');
  if (q === '') return true;
  return normalizeForSearch(candidate).replaceAll(' ', '').includes(q);
}
