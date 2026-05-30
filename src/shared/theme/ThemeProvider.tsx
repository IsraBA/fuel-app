import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightColors, darkColors, pastelTiles, type ColorPalette } from './colors';

export type ThemeMode = 'system' | 'light' | 'dark';
type Scheme = 'light' | 'dark';
const STORAGE_KEY = 'pref.themeMode';

interface ThemeValue {
  colors: ColorPalette;
  pastels: readonly string[];
  scheme: Scheme;
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

function usePersistedMode(): [ThemeMode, (m: ThemeMode) => void] {
  const [mode, setMode] = useState<ThemeMode>('system');
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((v) => {
      if (v === 'light' || v === 'dark' || v === 'system') setMode(v);
    });
  }, []);
  const update = (m: ThemeMode) => {
    setMode(m);
    void AsyncStorage.setItem(STORAGE_KEY, m);
  };
  return [mode, update];
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [mode, setMode] = usePersistedMode();
  const systemScheme: Scheme = system === 'dark' ? 'dark' : 'light';
  const scheme: Scheme = mode === 'system' ? systemScheme : mode;
  const value = useMemo<ThemeValue>(
    () => ({
      colors: scheme === 'dark' ? darkColors : lightColors,
      pastels: pastelTiles[scheme],
      scheme,
      mode,
      setMode,
    }),
    [scheme, mode, setMode],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
