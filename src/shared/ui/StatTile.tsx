import { View } from 'react-native';
import type { Ionicons } from '@expo/vector-icons';
import { Card } from './Card';
import { Txt } from './Txt';
import { IconChip } from './IconChip';
import { spacing } from '@/shared/theme';

interface Props {
  label: string;
  value: string;
  unit?: string;
  tint?: string; // pastel background for a livelier look
  icon?: keyof typeof Ionicons.glyphMap;
}

/** Compact metric card: label (+ optional icon) over a big value with a unit. */
export function StatTile({ label, value, unit, tint, icon }: Props) {
  return (
    <Card style={{ flex: 1, gap: spacing.xs, backgroundColor: tint, alignItems: 'flex-start' }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          alignSelf: 'stretch',
        }}
      >
        <Txt variant="caption" tone="muted">
          {label}
        </Txt>
        {icon ? <IconChip name={icon} size={14} /> : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
        <Txt variant="title" bold>
          {value}
        </Txt>
        {unit ? (
          <Txt variant="caption" tone="faint" style={{ marginBottom: 3 }}>
            {unit}
          </Txt>
        ) : null}
      </View>
    </Card>
  );
}
