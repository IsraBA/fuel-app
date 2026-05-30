import { View } from 'react-native';
import { Card } from './Card';
import { Txt } from './Txt';
import { spacing } from '@/shared/theme';

interface Props {
  label: string;
  value: string;
  unit?: string;
}

/** Compact metric card: small label over a big value with an optional unit. */
export function StatTile({ label, value, unit }: Props) {
  return (
    <Card style={{ flex: 1, gap: spacing.xs }}>
      <Txt variant="caption" tone="muted">
        {label}
      </Txt>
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
