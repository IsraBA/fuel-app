import { Modal, View, Pressable } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ImageZoom } from '@likashefqet/react-native-image-zoom';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';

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

/** Full-screen image with smooth pinch/double-tap/pan zoom; tap or back to close. */
export function FullScreenPhoto({ uri, onClose }: { uri: string | null; onClose: () => void }) {
  return (
    <Modal visible={Boolean(uri)} transparent animationType="fade" onRequestClose={onClose}>
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#000' }}>
        {uri ? (
          <ImageZoom
            uri={uri}
            style={{ flex: 1 }}
            resizeMode="contain"
            minScale={1}
            maxScale={6}
            doubleTapScale={3}
            isSingleTapEnabled
            onSingleTap={onClose}
          />
        ) : null}
        <CloseButton onClose={onClose} />
      </GestureHandlerRootView>
    </Modal>
  );
}
