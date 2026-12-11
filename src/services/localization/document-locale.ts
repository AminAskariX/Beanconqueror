/**
 * Map translation identifiers to BCP 47 document language tags.
 * Keep direction independent from numeric, date and storage formats.
 */
export function getDocumentLocale(language: string): {
  lang: string;
  dir: 'rtl' | 'ltr';
} {
  let lang: string;
  try {
    lang = Intl.getCanonicalLocales(language.replace(/_/g, '-'))[0] ?? 'en';
  } catch {
    lang = 'en';
  }
  const base = lang.split('-')[0];
  return { lang, dir: ['fa', 'ar', 'he', 'ur'].includes(base) ? 'rtl' : 'ltr' };
}

export function applyDocumentLocale(document: Document, language: string): void {
  const { lang, dir } = getDocumentLocale(language);
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
}
