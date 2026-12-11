import {
  applyDocumentLocale,
  getDocumentLocale,
} from '../document-locale';

describe('document locale', () => {
  it('uses RTL for Persian language tags', () => {
    expect(getDocumentLocale('fa')).toEqual({ lang: 'fa', dir: 'rtl' });
    expect(getDocumentLocale('fa_IR')).toEqual({ lang: 'fa-IR', dir: 'rtl' });
  });

  it('canonicalizes language identifiers without changing their direction', () => {
    expect(getDocumentLocale('zh_TW')).toEqual({ lang: 'zh-TW', dir: 'ltr' });
    expect(getDocumentLocale('en')).toEqual({ lang: 'en', dir: 'ltr' });
  });

  it('handles invalid and empty identifiers safely', () => {
    expect(getDocumentLocale('')).toEqual({ lang: 'en', dir: 'ltr' });
    expect(getDocumentLocale('not a locale')).toEqual({ lang: 'en', dir: 'ltr' });
  });

  it('supports other right-to-left languages', () => {
    for (const language of ['ar', 'he', 'ur']) {
      expect(getDocumentLocale(language).dir).toBe('rtl');
    }
  });

  it('restores LTR when the user switches back from Persian', () => {
    const doc = document.implementation.createHTMLDocument();
    applyDocumentLocale(doc, 'fa');
    expect(doc.documentElement.lang).toBe('fa');
    expect(doc.documentElement.dir).toBe('rtl');
    applyDocumentLocale(doc, 'en');
    expect(doc.documentElement.lang).toBe('en');
    expect(doc.documentElement.dir).toBe('ltr');
  });
});
