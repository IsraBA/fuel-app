import { useState } from 'react';
import { View, Image, Pressable } from 'react-native';
import { radius, spacing } from '@/shared/theme';
import type { CapturedPhoto } from '../types';
import { FullScreenPhoto } from './FullScreenPhoto';

/** Square thumbnails; tap to open a zoomable, swipe-to-close full-screen viewer. */
export function PhotoPreview({ photos }: { photos: CapturedPhoto[] }) {
  const [active, setActive] = useState<string | null>(null);
  if (photos.length === 0) return null;
  return (
    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
      {photos.map((p) => (
        <Pressable key={p.uri} onPress={() => setActive(p.uri)} style={{ flex: 1, aspectRatio: 1 }}>
          <Image
            source={{ uri: p.uri }}
            style={{ width: '100%', height: '100%', borderRadius: radius.md }}
          />
        </Pressable>
      ))}
      <FullScreenPhoto uri={active} onClose={() => setActive(null)} />
    </View>
  );
}
