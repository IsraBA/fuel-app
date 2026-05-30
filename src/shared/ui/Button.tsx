import { Pressable, Text, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, radius, spacing, fontSize, type ColorPalette } from '@/shared/theme';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
}

function containerStyle(colors: ColorPalette, primary: boolean, faded: boolean) {
  return {
    flexDirection: 'row' as const,
    gap: spacing.sm,
    backgroundColor: primary ? colors.primary : colors.card,
    borderRadius: radius.pill,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: primary ? 0 : 1,
    borderColor: colors.border,
    opacity: faded ? 0.6 : 1,
  };
}

/** Pill button. Primary = filled accent; secondary = white pill, accent text. */
export function Button({ label, onPress, variant = 'primary', icon, loading, disabled }: Props) {
  const { colors } = useTheme();
  const primary = variant === 'primary';
  const fg = primary ? colors.onPrimary : colors.primary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => containerStyle(colors, primary, pressed || !!disabled)}
    >
      {loading ? <ActivityIndicator color={fg} /> : null}
      {!loading && icon ? <Ionicons name={icon} size={18} color={fg} /> : null}
      {!loading ? (
        <Text style={{ color: fg, fontSize: fontSize.label, fontWeight: '600' }}>{label}</Text>
      ) : null}
    </Pressable>
  );
}