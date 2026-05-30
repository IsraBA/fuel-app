import { View } from 'react-native';
import { Txt } from '@/shared/ui';

/** Chart card header: title on the start, an optional highlighted detail on the end. */
export function ChartHeader({ title, detail }: { title: string; detail?: string | null }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignSelf: 'stretch',
      }}
    >
      <Txt variant="label" bold>
        {title}
      </Txt>
      {detail ? (
        <Txt variant="caption" tone="primary" bold>
          {detail}
        </Txt>
      ) : null}
    </View>
  );
}
