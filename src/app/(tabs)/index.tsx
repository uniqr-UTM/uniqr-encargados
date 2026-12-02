import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Linking, Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { leerQR } from '@/data/mock';
import { colors, radius, spacing } from '@/theme';

const web = process.env.EXPO_OS === 'web';

export default function Escanear() {
  const [permiso, pedirPermiso] = useCameraPermissions();
  const [activa, setActiva] = useState(true);
  const [luz, setLuz] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const bloqueo = useRef(false);

  // La cámara solo lee mientras esta pestaña está visible; al volver, se desbloquea.
  useFocusEffect(
    useCallback(() => {
      bloqueo.current = false;
      setActiva(true);
      return () => setActiva(false);
    }, []),
  );

  const leido = ({ data }: { data: string }) => {
    if (bloqueo.current) return;
    const m = leerQR(data);
    if (m.length !== 10) {
      setAviso('Este código no es de una credencial. Apunta al QR de la credencial del alumno.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    bloqueo.current = true;
    setAviso(null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.push({ pathname: '/alumno/[matricula]', params: { matricula: m, via: 'qr' } });
  };

  let visor: React.ReactNode;
  if (web) {
    visor = <Notice tone="info" text="En el navegador no se usa la cámara. Escribe la matrícula con el botón de abajo." />;
  } else if (!permiso) {
    visor = null;
  } else if (!permiso.granted) {
    visor = (
      <Notice
        tone="warning"
        title="UniQR necesita la cámara"
        text="Solo se usa para leer el código QR de la credencial. No se guardan fotos.">
        {permiso.canAskAgain ? (
          <Button title="Permitir la cámara" onPress={pedirPermiso} style={{ alignSelf: 'flex-start' }} />
        ) : (
          <Button variant="secondary" title="Abrir ajustes del teléfono" onPress={() => Linking.openSettings()} style={{ alignSelf: 'flex-start' }} />
        )}
      </Notice>
    );
  } else {
    visor = (
      <View style={{ gap: spacing.sm }}>
        <View style={{ aspectRatio: 1, borderRadius: radius.md, borderCurve: 'continuous', overflow: 'hidden', backgroundColor: '#1A1A1A' }}>
          {activa ? (
            <CameraView
              style={{ flex: 1 }}
              facing="back"
              enableTorch={luz}
              barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
              onBarcodeScanned={leido}
            />
          ) : null}
          <View pointerEvents="none" style={{ position: 'absolute', top: '20%', left: '20%', right: '20%', bottom: '20%', borderWidth: 3, borderColor: '#FFFFFF', borderRadius: radius.md }} />
          <Pressable
            accessibilityRole="switch"
            accessibilityLabel="Linterna"
            accessibilityState={{ checked: luz }}
            onPress={() => setLuz(!luz)}
            style={{ position: 'absolute', right: spacing.md, top: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: 44, paddingHorizontal: spacing.md, borderRadius: radius.full, backgroundColor: luz ? '#FFFFFF' : 'rgba(0,0,0,0.6)' }}>
            <Icon name="flash" color={luz ? colors.text : '#FFFFFF'} size={20} />
            <ThemedText variant="smallStrong" style={{ color: luz ? colors.text : '#FFFFFF' }}>{luz ? 'Linterna encendida' : 'Linterna'}</ThemedText>
          </Pressable>
        </View>
        <ThemedText variant="strong" style={{ textAlign: 'center' }}>Apunta al código QR de la credencial</ThemedText>
      </View>
    );
  }

  return (
    <Screen>
      {visor}
      {aviso ? <Notice tone="error" text={aviso} /> : null}
      <Button variant="secondary" title="No trae credencial o no se lee: escribir matrícula" onPress={() => router.push('/manual')} />
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Icon name="info" color={colors.textSecondary} size={20} />
        <ThemedText variant="small" style={{ flex: 1 }}>
          Revisa que la foto de la credencial sea de quien la presenta. UniQR no muestra fotos.
        </ThemedText>
      </View>
    </Screen>
  );
}
