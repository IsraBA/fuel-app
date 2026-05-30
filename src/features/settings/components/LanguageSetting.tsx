import { View } from 'react-native';
import { SectionHeader, SegmentedControl } from '@/shared/ui';
import { spacing } from '@/shared/theme';
import { useI18n, type LocalePref } from '@/shared/i18n';

/** Language control: System / עברית / English (flips RTL/LTR on change). */
export function LanguageSetting() {
  const { t, pref, setLocale } = useI18n();
  const options: { value: LocalePref; label: string }[] = [
    { value: 'system', label: t('settings.system') },
    { value: 'he', label: t('settings.hebrew') },
    { value: 'en', label: t('settings.english') },
  ];
  return (
    <View style={{ gap: spacing.sm }}>
      <SectionHeader title={t('settings.language')} />
      <SegmentedControl options={options} value={pref} onChange={setLocale} />
    </View>
  );
}
