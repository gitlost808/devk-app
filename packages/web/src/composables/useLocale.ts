import { localeLabels, supportedLocales, type AppLocale } from '@/i18n/messages';
import { i18n } from '@/plugins/i18n';

export function useLocale() {
  const locale = computed({
    get: () => i18n.global.locale.value as AppLocale,
    set: (value: AppLocale) => {
      i18n.global.locale.value = value;
    },
  });

  const localeOptions = supportedLocales.map((value) => ({
    value,
    label: localeLabels[value],
  }));

  return {
    locale,
    localeOptions,
  };
}
