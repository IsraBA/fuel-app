import { View, ActivityIndicator } from 'react-native';
import { useTheme } from '@/shared/theme';

/** Centered loading spinner for screen-level loading states. */
export function Loader() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 240 }}>
      <ActivityIndicator color={colors.primary} size="large" />
    </View>
  );
}
