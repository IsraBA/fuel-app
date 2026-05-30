import { View } from 'react-native';
import { Card, Txt } from '@/shared/ui';
import { useTheme, radius, spacing } from '@/shared/theme';
import { formatDecimal } from '@/shared/utils/format';
import type { ChartPoint } from '@/features/stats/calculations';

const CHART_HEIGHT = 150;

/** Vertical bar chart; the most recent bar is highlighted (Pepper-style). */
export function BarChart({ data }: { data: ChartPoint[] }) {
  const { colors } = useTheme();
  const max = Math.max(...data.map((d) => d.value), 1);
  const lastIndex = data.length - 1;
  return (
    <Card>
      {/* direction ltr so time always flows left→right, like numbers */}
      <View
        style={{ flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, direction: 'ltr' }}
      >
        {data.map((d, i) => {
          const active = i === lastIndex;
          return (
            <View key={`${d.label}-${i}`} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
              <Txt variant="caption" tone={active ? 'primary' : 'faint'} bold={active}>
                {formatDecimal(d.value)}
              </Txt>
              <View
                style={{
                  width: '100%',
                  height: Math.max(6, (d.value / max) * CHART_HEIGHT),
                  borderRadius: radius.sm,
                  backgroundColor: active ? colors.primary : colors.primaryTint,
                }}
              />
              <Txt variant="caption" tone="muted">
                {d.label}
              </Txt>
            </View>
          );
        })}
      </View>
    </Card>
  );
}
