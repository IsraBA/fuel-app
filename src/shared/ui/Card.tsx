import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';
import { useTheme, radius, spacing, shadow } from '@/shared/theme';

interface Props {
  children: ReactNode;
  style?: ViewStyle;
  padded?: boolean;
}

/** White (or dark) rounded surface with a soft shadow. */
export function Card({ children, style, padded = true }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        { backgroundColor: colors.card, borderRadius: radius.lg, padding: padded ? spacing.lg : 0 },
        shadow,
        style,
      ]}
    >
      {children}
    </View>
  );
}
