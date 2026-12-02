import { router } from 'expo-router';
import { Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { Group, Row } from '@/components/group';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { PASSWORD } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { colors, spacing } from '@/theme';

/** Solo para quien modera la prueba de usabilidad. */
export default function Prueba() {
  const { sinConexion, setSinConexion, reiniciar } = useApp();
  return (
    <Screen>
      <ThemedText>Cambia el escenario entre tareas. Quien participa no debe ver esta pantalla.</ThemedText>
      <Group title="Accesos de prueba">
        <Row title="lab.electronica" subtitle={`Contraseña ${PASSWORD} · préstamos de laboratorio`} />
        <Row title="biblioteca" subtitle={`Contraseña ${PASSWORD} · préstamos y asistencia`} />
      </Group>
      <Group title="Escenario">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
          <ThemedText style={{ flex: 1 }}>Simular sin conexión</ThemedText>
          <Switch accessibilityLabel="Simular sin conexión" value={sinConexion} onValueChange={setSinConexion} trackColor={{ true: colors.primary, false: colors.control }} thumbColor={colors.background} />
        </View>
      </Group>
      <Button title="Reiniciar para el siguiente participante" onPress={() => { reiniciar(); router.replace('/'); }} />
    </Screen>
  );
}
