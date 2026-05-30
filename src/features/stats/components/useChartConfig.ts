import { useWindowDimensions } from 'react-native';
import { useTheme, spacing } from '@/shared/theme';

/** Theme-aware chart-kit config + the width that fits inside a padded Card. */
export function useChartConfig() {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  // Subtract the screen padding and the card padding on both sides.
  const chartWidth = width - spacing.lg * 4;
  const config = {
    backgroundGradientFrom: colors.card,
    backgroundGradientTo: colors.card,
    decimalPlaces: 1,
    color: () => colors.primary,
    labelColor: () => colors.textMuted,
    propsForBackgroundLines: { stroke: colors.border },
    propsForDots: { r: '4', strokeWidth: '0', fill: colors.primary },
    barPercentage: 0.6,
  };
  return { config, chartWidth };
}
