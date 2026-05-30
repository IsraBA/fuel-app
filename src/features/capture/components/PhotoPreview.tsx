import { useState } from 'react';
import { View, Image, Pressable } from 'react-native';
import { radius, spacing } from '@/shared/theme';
import { FullScreenPhoto } from './FullScreenPhoto';

/** Square thumbnails; tap to open a natural, zoomable full-screen gallery. */
export function PhotoPreview({ photos }: { photos: { uri: string }[] }) {
  const [index, setIndex] = useState<number | null>(null);
  if (photos.length === 0) return null;
  const uris = photos.map((p) => p.uri);
  return (
    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
      {photos.map((p, i) => (
        <Pressable key={p.uri} onPress={() => setIndex(i)} style={{ flex: 1, aspectRatio: 1 }}>
          <Image
            source={{ uri: p.uri }}
            style={{ width: '100%', height: '100%', borderRadius: radius.md }}
          />
        </Pressable>
      ))}
      <FullScreenPhoto uris={uris} index={index} onClose={() => setIndex(null)} />
    </View>
  );
}
