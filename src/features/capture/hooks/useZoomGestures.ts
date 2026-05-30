import { Gesture } from 'react-native-gesture-handler';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

const CLOSE_THRESHOLD = 120;
const ZOOMED = 2.5;

/** Pinch-zoom, pan-when-zoomed, double-tap, and swipe-to-close for an image. */
export function useZoomGestures(onClose: () => void) {
  const scale = useSharedValue(1);
  const startScale = useSharedValue(1);
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const startTx = useSharedValue(0);
  const startTy = useSharedValue(0);

  const pinch = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = Math.max(1, startScale.value * e.scale);
    })
    .onEnd(() => {
      startScale.value = scale.value;
      if (scale.value <= 1) {
        tx.value = withTiming(0);
        ty.value = withTiming(0);
        startTx.value = 0;
        startTy.value = 0;
      }
    });

  const pan = Gesture.Pan()
    .onStart(() => {
      startTx.value = tx.value;
      startTy.value = ty.value;
    })
    .onUpdate((e) => {
      if (scale.value > 1) {
        tx.value = startTx.value + e.translationX;
        ty.value = startTy.value + e.translationY;
      } else {
        ty.value = e.translationY;
      }
    })
    .onEnd((e) => {
      if (scale.value > 1) return;
      if (Math.abs(e.translationY) > CLOSE_THRESHOLD) runOnJS(onClose)();
      else ty.value = withTiming(0);
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (scale.value > 1) {
        scale.value = withTiming(1);
        startScale.value = 1;
        tx.value = withTiming(0);
        ty.value = withTiming(0);
        startTx.value = 0;
        startTy.value = 0;
      } else {
        scale.value = withTiming(ZOOMED);
        startScale.value = ZOOMED;
      }
    });

  const gesture = Gesture.Simultaneous(pinch, pan, doubleTap);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }, { translateY: ty.value }, { scale: scale.value }],
  }));
  return { gesture, style };
}
