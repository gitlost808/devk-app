export const supportedCallbackLocales = ['de', 'en'] as const;

export type CallbackRequestLocale = (typeof supportedCallbackLocales)[number];

export function resolveCallbackRequestLocale(
  acceptLanguageHeader?: string,
): CallbackRequestLocale {
  if (!acceptLanguageHeader) {
    return 'de';
  }

  const languageTags = acceptLanguageHeader
    .split(',')
    .map((entry) => entry.trim().split(';')[0]?.toLowerCase())
    .filter((entry): entry is string => Boolean(entry));

  for (const tag of languageTags) {
    const shortLocale = tag.slice(0, 2);
    if (
      supportedCallbackLocales.includes(
        shortLocale as CallbackRequestLocale,
      )
    ) {
      return shortLocale as CallbackRequestLocale;
    }
  }

  return 'de';
}
