import { Button } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { signOut } from '@/shared/lib/supabase';

/** Signs the user out; the auth gate then routes back to the login screen. */
export function SignOutButton() {
  const { t } = useI18n();
  return <Button label={t('settings.signOut')} variant="secondary" icon="log-out-outline" onPress={signOut} />;
}
