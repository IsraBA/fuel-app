import type { ReactNode } from 'react';
import { ScrollView, View, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';

interface Props {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  /** Enable pull-to-refresh (only when scrolling). */
  refreshing?: boolean;
  onRefresh?: () => void;
}

/** Themed, safe-area-aware page container. Sets layout direction by language. */
export function Screen({ children, scroll = true, padded = true, refreshing, onRefresh }: Props) {
  const { colors } = useTheme();
  const { isRTL } = useI18n();
  const insets = useSafeAreaInsets();
  const base = {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: insets.top,
    direction: isRTL ? ('rtl' as const) : ('ltr' as const),
  };
  const content = padded ? { padding: spacing.lg, gap: spacing.lg } : undefined;

  if (!scroll) return <View style={[base, content]}>{children}</View>;
  return (
    <ScrollView
      style={base}
      contentContainerStyle={[content, { paddingBottom: insets.bottom + spacing.xl }]}
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={Boolean(refreshing)}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        ) : undefined
      }
    >
      {children}
    </ScrollView>
  );
}
