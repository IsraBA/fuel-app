import { getLocales } from 'expo-localization';
import type { Translations } from './translations/en';

export type Language = 'he' | 'en';
export type LocalePref = 'system' | Language;

/** Resolves a dot-path (e.g. "home.title") to its string, or the path itself. */
export function lookup(dict: Translations, path: string): string {
  let cur: unknown = dict;
  for (const part of path.split('.')) {
    cur = (cur as Record<string, unknown> | undefined)?.[part];
  }
  return typeof cur === 'string' ? cur : path;
}

/** The device's preferred language, mapped to one we support. */
export function deviceLanguage(): Language {
  return getLocales()[0]?.languageCode === 'he' ? 'he' : 'en';
}

/**
 * Layout direction is driven via the `direction` style prop on containers
 * (see Screen) rather than I18nManager.forceRTL — the native flip is unreliable
 * in Expo Go and needs a full restart. This way RTL works everywhere, instantly.
 */
export type Direction = 'ltr' | 'rtl';
