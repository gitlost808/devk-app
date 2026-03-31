import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resolveInitialLocale } from './i18n';

describe('resolveInitialLocale', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.unstubAllGlobals();
  });

  it('prefers a stored supported locale', () => {
    window.localStorage.setItem('devk-callback-locale', 'en');

    expect(resolveInitialLocale()).toBe('en');
  });

  it('falls back to the browser locale when supported', () => {
    vi.stubGlobal('navigator', { language: 'en-GB' });

    expect(resolveInitialLocale()).toBe('en');
  });

  it('falls back to german when browser locale is unsupported', () => {
    vi.stubGlobal('navigator', { language: 'fr-FR' });

    expect(resolveInitialLocale()).toBe('de');
  });
});
