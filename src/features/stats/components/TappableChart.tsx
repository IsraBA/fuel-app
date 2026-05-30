import type { ReactNode } from 'react';
import { Pressable } from 'react-native';

interface Props {
  count: number;
  width: number;
  onSelect: (index: number) => void;
  children: ReactNode;
}

/**
 * Makes a chart tappable by mapping the horizontal touch position to a bar/point
 * index. Used for chart types (e.g. BarChart) that lack a native press callback.
 */
export function TappableChart({ count, width, onSelect, children }: Props) {
  return (
    <Pressable
      onPress={(e) => {
        const index = Math.floor((e.nativeEvent.locationX / width) * count);
        onSelect(Math.min(count - 1, Math.max(0, index)));
      }}
    >
      {children}
    </Pressable>
  );
}
