import { View } from 'react-native';
import type { Ionicons } from '@expo/vector-icons';
import { Card, Txt, IconChip } from '@/shared/ui';
import { useTheme, spacing } from '@/shared/theme';

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  unit?: string;
}

/** Highlighted banner: icon + label on the start, big value + unit on the end. */
export function StatBanner({ icon, label, value, unit }: Props) {
  const { colors } = useTheme();
  return (
    <Card
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.primaryTint,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <IconChip name={icon} tint={colors.card} />
        <Txt variant="label" bold>
          {label}
        </Txt>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
        <Txt variant="heading" bold>
          {value}
        </Txt>
        {unit ? (
          <Txt variant="caption" tone="muted" style={{ marginBottom: 4 }}>
            {unit}
          </Txt>
        ) : null}
      </View>
    </Card>
  );
}
