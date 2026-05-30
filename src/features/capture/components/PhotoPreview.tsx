import { useState } from 'react';
import { View, Image, Pressable } from 'react-native';
import ImageView from 'react-native-image-viewing';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';
import type { CapturedPhoto } from '../types';

/** Back-arrow overlay for the full-screen viewer (direction-aware). */
function ViewerHeader({ onClose }: { onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const { isRTL } = useI18n();
  return (
    <View
      style={{
        paddingTop: insets.top + 8,
        paddingHorizontal: spacing.lg,
        alignItems: isRTL ? 'flex-end' : 'flex-start',
      }}
    >
      <Pressable onPress={onClose} hitSlop={12}>
        <Ionicons name={isRTL ? 'arrow-forward' : 'arrow-back'} size={28} color="#fff" />
      </Pressable>
    </View>
  );
}

/** Square thumbnails; tap to open a zoomable, swipe-to-close full-screen viewer. */
export function PhotoPreview({ photos }: { photos: CapturedPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  if (photos.length === 0) return null;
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
      <ImageView
        images={photos.map((p) => ({ uri: p.uri }))}
        imageIndex={index ?? 0}
        visible={index !== null}
        onRequestClose={() => setIndex(null)}
        HeaderComponent={() => <ViewerHeader onClose={() => setIndex(null)} />}
      />
    </View>
  );
}
