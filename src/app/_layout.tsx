import { SourceSans3_400Regular } from '@expo-google-fonts/source-sans-3/400Regular';
import { SourceSans3_600SemiBold } from '@expo-google-fonts/source-sans-3/600SemiBold';
import { SourceSans3_700Bold } from '@expo-google-fonts/source-sans-3/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { KeyboardProvider } from '@/components/keyboard';
import { AppStateProvider, useApp } from '@/state/app-state';
import { colors, fonts } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <AppStateProvider>
      <StatusBar style="dark" />
      <KeyboardProvider statusBarTranslucent navigationBarTranslucent preserveEdgeToEdge>
        <Rutas />
      </KeyboardProvider>
    </AppStateProvider>
  );
}

function Rutas() {
  const { listo: datosListos, area } = useApp();
  const [fuentes, errorFuentes] = useFonts({ SourceSans3_400Regular, SourceSans3_600SemiBold, SourceSans3_700Bold });
  const listo = datosListos && (fuentes || !!errorFuentes);
  useEffect(() => {
    if (listo) SplashScreen.hideAsync();
  }, [listo]);
  if (!listo) return null;

  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontFamily: fonts.semibold },
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
        headerBackTitle: 'Atrás',
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Protected guard={!!area}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Escanear' }} />
        <Stack.Screen name="manual" options={{ title: 'Sin credencial', headerBackTitle: 'Cancelar' }} />
        <Stack.Screen name="alumno/[matricula]" options={{ title: 'Alumno', headerBackTitle: 'Escanear otra' }} />
        <Stack.Screen name="prestar/[matricula]" options={{ title: 'Nuevo préstamo', headerBackTitle: 'Cancelar' }} />
        <Stack.Screen name="recibir/[folio]" options={{ title: 'Recibir', headerBackTitle: 'Cancelar' }} />
        <Stack.Screen name="reporte/[folio]" options={{ title: 'Reporte del alumno' }} />
        <Stack.Screen name="adeudo/[folio]" options={{ title: 'Adeudo' }} />
        <Stack.Screen name="reglas" options={{ title: 'Reglas del área' }} />
        <Stack.Screen name="mes" options={{ title: 'Reporte del mes' }} />
        <Stack.Screen name="ayuda" options={{ title: 'Ayuda' }} />
      </Stack.Protected>
      <Stack.Protected guard={!area}>
        <Stack.Screen name="login" options={{ headerShown: false, title: 'Entrar' }} />
      </Stack.Protected>
      <Stack.Screen name="prueba" options={{ title: 'Panel de moderación' }} />
    </Stack>
  );
}
