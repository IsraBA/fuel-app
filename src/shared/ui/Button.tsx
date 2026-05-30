import { Pressable, Text, ActivityIndicator } from 'react-native';
import { useTheme, radius, spacing, fontSize } from '@/shared/theme';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
  disabled?: boolean;
}

/** Pill-shaped button. Primary = filled accent; secondary = muted surface. */
export function Button({ label, onPress, variant = 'primary', loading, disabled }: Props) {
  const { colors } = useTheme();
  const bg = variant === 'primary' ? colors.primary : colors.cardMuted;
  const fg = variant === 'primary' ? colors.onPrimary : colors.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => ({
        backgroundColor: bg,
        borderRadius: radius.pill,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        alignItems: 'center',
        opacity: pressed || disabled ? 0.6 : 1,
      })}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <Text style={{ color: fg, fontSize: fontSize.label, fontWeight: '600' }}>{label}</Text>
      )}
    </Pressable>
  );
}
