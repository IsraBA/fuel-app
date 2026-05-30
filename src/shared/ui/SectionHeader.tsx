import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Txt } from './Txt';
import { spacing } from '@/shared/theme';

interface Props {
  title: string;
  action?: ReactNode;
}

/** Right-aligned (in RTL) section title with an optional trailing action. */
export function SectionHeader({ title, action }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
      }}
    >
      <Txt variant="label" bold>
        {title}
      </Txt>
      {action}
    </View>
  );
}
