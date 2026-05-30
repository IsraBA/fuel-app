import { View, ActivityIndicator } from 'react-native';
import { Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';

/** The "reading your photos…" loading state while the AI extracts data. */
export function AnalyzingStep() {
  const { t } = useI18n();
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxl }}>
      <ActivityIndicator color={colors.primary} size="large" />
      <Txt tone="muted">{t('capture.analyzing')}</Txt>
    </View>
  );
}
