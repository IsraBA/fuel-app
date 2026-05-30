import { Modal, View, Pressable } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Gallery from 'react-native-awesome-gallery';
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

interface Props {
  uris: string[];
  index: number | null;
  onClose: () => void;
}

/** Natural full-screen gallery: pinch/pan/double-tap zoom + swipe to dismiss. */
export function FullScreenPhoto({ uris, index, onClose }: Props) {
  return (
    <Modal visible={index !== null} transparent animationType="fade" onRequestClose={onClose}>
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#000' }}>
        <Gallery data={uris} initialIndex={index ?? 0} onSwipeToClose={onClose} />
        <CloseButton onClose={onClose} />
      </GestureHandlerRootView>
    </Modal>
  );
}
