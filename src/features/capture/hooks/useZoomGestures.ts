import { Gesture } from 'react-native-gesture-handler';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

const CLOSE_THRESHOLD = 120;
const ZOOMED = 2;

/** Pinch-to-zoom, double-tap-to-zoom, and swipe-to-close gestures for an image. */
export function useZoomGestures(onClose: () => void) {
  const scale = useSharedValue(1);
  const startScale = useSharedValue(1);
  const ty = useSharedValue(0);

  const pinch = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = Math.max(1, startScale.value * e.scale);
    })
    .onEnd(() => {
      startScale.value = scale.value;
    });

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      if (scale.value <= 1) ty.value = e.translationY;
    })
    .onEnd((e) => {
      if (scale.value <= 1 && Math.abs(e.translationY) > CLOSE_THRESHOLD) runOnJS(onClose)();
      else ty.value = withTiming(0);
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      const zoomed = scale.value > 1;
      scale.value = withTiming(zoomed ? 1 : ZOOMED);
      startScale.value = zoomed ? 1 : ZOOMED;
    });

  const gesture = Gesture.Simultaneous(pinch, pan, doubleTap);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: ty.value }, { scale: scale.value }],
  }));
  return { gesture, style };
}
