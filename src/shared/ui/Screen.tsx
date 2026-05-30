import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, spacing } from '@/shared/theme';

interface Props {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
}

/** Themed, safe-area-aware page container. */
export function Screen({ children, scroll = true, padded = true }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const base = { flex: 1, backgroundColor: colors.background, paddingTop: insets.top };
  const content = padded ? { padding: spacing.lg, gap: spacing.lg } : undefined;

  if (!scroll) return <View style={[base, content]}>{children}</View>;
  return (
    <ScrollView
      style={base}
      contentContainerStyle={[content, { paddingBottom: insets.bottom + spacing.xl }]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}
