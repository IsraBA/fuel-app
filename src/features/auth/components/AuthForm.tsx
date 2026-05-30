import { View, Pressable } from 'react-native';
import { TextField, Button, Txt } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useTheme, spacing } from '@/shared/theme';
import { useAuthForm } from '../hooks/useAuthForm';

/** Email/password fields, submit button, and a sign-in/sign-up toggle. */
export function AuthForm() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const f = useAuthForm();
  const isSignin = f.mode === 'signin';
  return (
    <View style={{ gap: spacing.md, alignItems: 'stretch' }}>
      <TextField
        label={t('auth.email')}
        value={f.email}
        onChangeText={f.setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextField
        label={t('auth.password')}
        value={f.password}
        onChangeText={f.setPassword}
        secureTextEntry
        autoCapitalize="none"
      />
      {f.error ? <Txt style={{ color: colors.negative }}>{f.error}</Txt> : null}
      {f.confirmSent ? (
        <Txt style={{ color: colors.positive }}>{t('auth.checkEmail')}</Txt>
      ) : null}
      <Button
        label={t(isSignin ? 'auth.signIn' : 'auth.signUp')}
        onPress={f.submit}
        loading={f.loading}
      />
      <Pressable onPress={f.toggleMode}>
        <Txt tone="primary">{t(isSignin ? 'auth.toggleToSignUp' : 'auth.toggleToSignIn')}</Txt>
      </Pressable>
    </View>
  );
}
