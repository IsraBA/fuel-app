import { useState } from 'react';
import { View, Image, Pressable, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';
import type { CapturedPhoto } from '../types';

/** Full-screen image viewer with a back button (direction-aware). */
function Viewer({ uri, onClose }: { uri: string | null; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const { isRTL } = useI18n();
  return (
    <Modal visible={Boolean(uri)} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.96)' }}>
        <Pressable
          onPress={onClose}
          hitSlop={12}
          style={{ position: 'absolute', top: insets.top + 8, [isRTL ? 'right' : 'left']: 16, zIndex: 1 }}
        >
          <Ionicons name={isRTL ? 'arrow-forward' : 'arrow-back'} size={28} color="#fff" />
        </Pressable>
        {uri ? <Image source={{ uri }} style={{ flex: 1 }} resizeMode="contain" /> : null}
      </View>
    </Modal>
  );
}

/** Square thumbnails of the captured photos; tap to view full-screen. */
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
      <Viewer uri={active} onClose={() => setActive(null)} />
    </View>
  );
}
