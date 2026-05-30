import { View } from 'react-native';
import { Screen, Txt, IconChip } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { spacing } from '@/shared/theme';
import { AuthForm } from './components/AuthForm';

/** Sign-in / sign-up screen, shown by the auth gate when there's no session. */
export function AuthScreen() {
  const { t } = useI18n();
  return (
    <Screen scroll={false}>
      <View style={{ flex: 1, justifyContent: 'center', gap: spacing.xl }}>
        <View style={{ alignItems: 'center', gap: spacing.sm }}>
          {/* TODO: replace placeholder logo with real brand icon */}
          <IconChip name="car-sport" size={28} />
          <Txt variant="heading" bold>
            {t('common.appName')}
          </Txt>
        </View>
        <AuthForm />
      </View>
    </Screen>
  );
}
