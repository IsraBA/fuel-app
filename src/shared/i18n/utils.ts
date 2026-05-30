import { I18nManager } from 'react-native';
import { reloadAppAsync } from 'expo';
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
 * Applies layout direction. Changing RTL/LTR at runtime requires a reload for
 * native layout to flip, so we reload only when the direction actually changes.
 */
export function applyDirection(isRTL: boolean): void {
  I18nManager.allowRTL(true);
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
    void reloadAppAsync();
  }
}
