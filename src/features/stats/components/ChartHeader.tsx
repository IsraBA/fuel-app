import { View } from 'react-native';
import { Txt } from '@/shared/ui';
import { spacing } from '@/shared/theme';

/** Chart card header: title on the start, an optional highlighted detail on the end. */
export function ChartHeader({ title, detail }: { title: string; detail?: string | null }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignSelf: 'stretch',
        gap: spacing.sm,
      }}
    >
      <Txt variant="label" bold>
        {title}
      </Txt>
      {detail ? (
        <Txt variant="caption" tone="primary" bold numberOfLines={1} style={{ flexShrink: 1 }}>
          {detail}
        </Txt>
      ) : null}
    </View>
  );
}
