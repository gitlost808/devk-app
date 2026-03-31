import { watch } from 'vue';
import { createI18n } from 'vue-i18n';
import {
  type AppLocale,
  messages,
  supportedLocales,
} from '@/i18n/messages';
import { vuetify } from './vuetify';

const storageKey = 'devk-callback-locale';

function isSupportedLocale(value: string): value is AppLocale {
  return supportedLocales.includes(value as AppLocale);
}

export function resolveInitialLocale(): AppLocale {
  if (typeof window === 'undefined') {
    return 'de';
  }

  const storedLocale = window.localStorage.getItem(storageKey);
  if (storedLocale && isSupportedLocale(storedLocale)) {
    return storedLocale;
  }

  const browserLocale = window.navigator.language.toLowerCase().slice(0, 2);
  return isSupportedLocale(browserLocale) ? browserLocale : 'de';
}

const initialLocale = resolveInitialLocale();

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages,
});

function syncLocale(locale: AppLocale) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(storageKey, locale);
  }

  vuetify.locale.current.value = locale;
}

syncLocale(initialLocale);

watch(
  () => i18n.global.locale.value as AppLocale,
  (locale) => {
    syncLocale(locale);
  },
);
