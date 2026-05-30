import { Modal, useWindowDimensions, View, Pressable } from 'react-native';
import { GestureHandlerRootView, GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';
import { useZoomGestures } from '../hooks/useZoomGestures';

function CloseButton({ onClose }: { onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const { isRTL } = useI18n();
  return (
    <View
      style={{ position: 'absolute', top: insets.top + 8, [isRTL ? 'right' : 'left']: spacing.lg }}
    >
      <Pressable onPress={onClose} hitSlop={12}>
        <Ionicons name={isRTL ? 'arrow-forward' : 'arrow-back'} size={28} color="#fff" />
      </Pressable>
    </View>
  );
}

function Zoomable({ uri, onClose }: { uri: string; onClose: () => void }) {
  const { width, height } = useWindowDimensions();
  const { gesture, style } = useZoomGestures(onClose);
  return (
    <GestureDetector gesture={gesture}>
      <Animated.Image source={{ uri }} style={[{ width, height }, style]} resizeMode="contain" />
    </GestureDetector>
  );
}

/** Full-screen, zoomable, swipe-to-close image viewer (works on New Arch). */
export function FullScreenPhoto({ uri, onClose }: { uri: string | null; onClose: () => void }) {
  return (
    <Modal visible={Boolean(uri)} transparent animationType="fade" onRequestClose={onClose}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.97)', justifyContent: 'center' }}>
          {uri ? <Zoomable uri={uri} onClose={onClose} /> : null}
          <CloseButton onClose={onClose} />
        </View>
      </GestureHandlerRootView>
    </Modal>
  );
}
