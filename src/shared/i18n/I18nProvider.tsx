import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { en } from './translations/en';
import { he } from './translations/he';
import {
  applyDirection,
  deviceLanguage,
  lookup,
  type Language,
  type LocalePref,
} from './utils';

const STORAGE_KEY = 'pref.locale';

interface I18nValue {
  t: (path: string) => string;
  language: Language;
  isRTL: boolean;
  pref: LocalePref;
  setLocale: (p: LocalePref) => void;
}

const I18nContext = createContext<I18nValue | null>(null);

function usePersistedLocale(): [LocalePref, (p: LocalePref) => void] {
  const [pref, setPref] = useState<LocalePref>('system');
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((v) => {
      if (v === 'system' || v === 'he' || v === 'en') setPref(v);
    });
  }, []);
  const update = (p: LocalePref) => {
    setPref(p);
    void AsyncStorage.setItem(STORAGE_KEY, p);
  };
  return [pref, update];
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [pref, setLocale] = usePersistedLocale();
  const language: Language = pref === 'system' ? deviceLanguage() : pref;
  useEffect(() => applyDirection(language === 'he'), [language]);
  const value = useMemo<I18nValue>(
    () => ({
      t: (path: string) => lookup(language === 'he' ? he : en, path),
      language,
      isRTL: language === 'he',
      pref,
      setLocale,
    }),
    [language, pref, setLocale],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
