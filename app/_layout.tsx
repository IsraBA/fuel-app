import { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProviders } from '@/shared/providers/AppProviders';
import { useTheme } from '@/shared/theme';
import { useI18n } from '@/shared/i18n';
import { useAuth } from '@/features/auth';

/** Redirects to /login when signed out, and away from it once signed in. */
function useProtectedRoute(session: unknown, loading: boolean) {
  const segments = useSegments();
  const router = useRouter();
  useEffect(() => {
    if (loading) return;
    const inAuth = segments[0] === 'login';
    if (!session && !inAuth) router.replace('/login');
    else if (session && inAuth) router.replace('/');
  }, [session, loading, segments, router]);
}

function RootNavigator() {
  const { colors, scheme } = useTheme();
  const { t } = useI18n();
  const { session, loading } = useAuth();
  useProtectedRoute(session, loading);
  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name="capture"
          options={{
            headerShown: true,
            presentation: 'modal',
            title: t('capture.title'),
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerShadowVisible: false,
          }}
        />
      </Stack>
      {loading ? (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : null}
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
