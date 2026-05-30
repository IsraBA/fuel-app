import { Screen } from '@/shared/ui';
import { AppearanceSetting } from './components/AppearanceSetting';
import { LanguageSetting } from './components/LanguageSetting';
import { SignOutButton } from './components/SignOutButton';

/** Settings: appearance, language, and sign-out. */
export function SettingsScreen() {
  return (
    <Screen>
      <AppearanceSetting />
      <LanguageSetting />
      <SignOutButton />
    </Screen>
  );
}
