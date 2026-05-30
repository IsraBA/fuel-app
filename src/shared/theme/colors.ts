/**
 * Color tokens for light and dark schemes. Both palettes share the same keys,
 * so components read `useTheme().colors` and never branch on the scheme.
 * Green accent in several shades; clean, modern, card-based look.
 */

export interface ColorPalette {
  primary: string;
  primaryDark: string;
  primaryTint: string; // subtle accent background
  onPrimary: string; // text/icon on top of primary

  background: string; // app canvas
  card: string; // surfaces
  cardMuted: string;
  border: string;

  text: string;
  textMuted: string;
  textFaint: string; // cents portion of big numbers

  iconChip: string; // dark/contrasting circle behind icons
  iconChipFg: string;

  positive: string;
  negative: string;
}

export const lightColors: ColorPalette = {
  primary: '#0E9F6E',
  primaryDark: '#0A7D57',
  primaryTint: '#E3F5EC',
  onPrimary: '#FFFFFF',
  background: '#F2F3F5',
  card: '#FFFFFF',
  cardMuted: '#F7F8FA',
  border: '#E7E9EC',
  text: '#16191D',
  textMuted: '#6B7280',
  textFaint: '#AEB4BC',
  iconChip: '#16191D',
  iconChipFg: '#FFFFFF',
  positive: '#16A34A',
  negative: '#EF4444',
};

export const darkColors: ColorPalette = {
  primary: '#2BBE86',
  primaryDark: '#1F8E66',
  primaryTint: '#13332A',
  onPrimary: '#06231A',
  background: '#0E1113',
  card: '#181C1F',
  cardMuted: '#1F2428',
  border: '#2A3035',
  text: '#F2F4F5',
  textMuted: '#9BA3AB',
  textFaint: '#5C656D',
  iconChip: '#F2F4F5',
  iconChipFg: '#0E1113',
  positive: '#34D27B',
  negative: '#F87171',
};

/** Pastel tile backgrounds, one set per scheme (cycled by index). */
export const pastelTiles = {
  light: ['#E3F5EC', '#EAF6D7', '#FCE7F0', '#FFE9D6', '#E4ECFB', '#F0E8FB'],
  dark: ['#13332A', '#22301A', '#33212A', '#332617', '#1B2538', '#271E33'],
} as const;
