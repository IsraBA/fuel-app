import { View } from 'react-native';
import { SectionHeader, SegmentedControl } from '@/shared/ui';
import { useTheme, type ThemeMode, spacing } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';

/** Appearance control: System / Light / Dark. */
export function AppearanceSetting() {
  const { t } = useI18n();
  const { mode, setMode } = useTheme();
  const options: { value: ThemeMode; label: string }[] = [
    { value: 'system', label: t('settings.system') },
    { value: 'light', label: t('settings.light') },
    { value: 'dark', label: t('settings.dark') },
  ];
  return (
    <View style={{ gap: spacing.sm }}>
      <SectionHeader title={t('settings.appearance')} />
      <SegmentedControl options={options} value={mode} onChange={setMode} />
    </View>
  );
}
