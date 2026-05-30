import { Screen } from '@/shared/ui';
import { AppearanceSetting } from './components/AppearanceSetting';
import { LanguageSetting } from './components/LanguageSetting';

/** Settings: appearance + language now; sign-out added when auth is wired. */
export function SettingsScreen() {
  return (
    <Screen>
      <AppearanceSetting />
      <LanguageSetting />
    </Screen>
  );
}
