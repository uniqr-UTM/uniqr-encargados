import { Switch, View } from 'react-native';

import { Group } from '@/components/group';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useApp, type Reglas } from '@/state/app-state';
import { colors, spacing } from '@/theme';

/** Cada área decide sus reglas (N6, H9). */
export default function ReglasArea() {
  const { reglasArea, setRegla, areaInfo } = useApp();
  const items: { k: keyof Reglas; t: string; d: string }[] = [
    { k: 'bloquearConAdeudo', t: 'No prestar si debe material aquí', d: 'El botón de préstamo se desactiva hasta cerrar el adeudo.' },
    { k: 'avisarOtrasAreas', t: 'Avisar si debe en otra área', d: 'Solo se avisa; no impide prestar.' },
    { k: 'sinCredencial', t: 'Aceptar otra identificación oficial', d: 'Para quien no trae la credencial: INE, licencia o pasaporte.' },
    ...(areaInfo!.asistencia ? [{ k: 'soloHorario' as const, t: 'Registrar solo a quien tiene horario obligatorio', d: 'Quien viene por su cuenta no necesita registrarse.' }] : []),
  ];
  return (
    <Screen>
      <ThemedText>Reglas de {areaInfo!.nombre}. Los cambios se aplican al siguiente alumno que escanees.</ThemedText>
      <Group>
        {items.map((i) => (
          <View key={i.k} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
            <View style={{ flex: 1, gap: 2 }}>
              <ThemedText variant="strong">{i.t}</ThemedText>
              <ThemedText variant="small">{i.d}</ThemedText>
            </View>
            <Switch accessibilityLabel={i.t} value={reglasArea[i.k]} onValueChange={(v) => setRegla(i.k, v)} trackColor={{ true: colors.primary, false: colors.control }} thumbColor={colors.background} />
          </View>
        ))}
      </Group>
    </Screen>
  );
}
