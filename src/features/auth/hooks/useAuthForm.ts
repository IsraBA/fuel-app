import { useState } from 'react';
import { signInWithPassword, signUpWithPassword } from '@/shared/lib/supabase';

export type AuthMode = 'signin' | 'signup';

/** Local state + submit logic for the email/password auth form. */
export function useAuthForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<AuthMode>('signin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setLoading(true);
    setError(null);
    const fn = mode === 'signin' ? signInWithPassword : signUpWithPassword;
    const { error: err } = await fn(email.trim(), password);
    if (err) setError(err.message);
    setLoading(false);
  };

  const toggleMode = () => setMode((m) => (m === 'signin' ? 'signup' : 'signin'));

  return { email, setEmail, password, setPassword, mode, toggleMode, loading, error, submit };
}
