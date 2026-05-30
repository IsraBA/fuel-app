import { View, Pressable } from 'react-native';
import { Txt } from './Txt';
import { useTheme, radius, spacing } from '@/shared/theme';

interface Option<T> {
  value: T;
  label: string;
}

interface Props<T extends string> {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Pill-style segmented toggle; the active segment lifts onto a card surface. */
export function SegmentedControl<T extends string>({ options, value, onChange }: Props<T>) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.cardMuted,
        borderRadius: radius.pill,
        padding: 4,
      }}
    >
      {options.map((o) => (
        <Pressable
          key={o.value}
          onPress={() => onChange(o.value)}
          style={{
            flex: 1,
            paddingVertical: spacing.sm,
            borderRadius: radius.pill,
            backgroundColor: o.value === value ? colors.card : 'transparent',
            alignItems: 'center',
          }}
        >
          <Txt tone={o.value === value ? 'primary' : 'muted'} bold={o.value === value}>
            {o.label}
          </Txt>
        </Pressable>
      ))}
    </View>
  );
}
