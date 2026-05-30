import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';

/**
 * Temporary placeholder home screen so the project boots end-to-end.
 * Replaced by the real Home feature in the UI phase.
 */
export default function HomeScreen() {
  const { colors } = useTheme();
  const { t } = useI18n();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.primary }]}>⛽ {t('common.appName')}</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>{t('home.title')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontSize: 32, fontWeight: '700' },
  subtitle: { fontSize: 16 },
});
