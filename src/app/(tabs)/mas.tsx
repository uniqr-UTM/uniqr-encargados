import { router } from 'expo-router';
import { Pressable } from 'react-native';

import { confirmar } from '@/components/confirm';
import { Group, Row } from '@/components/group';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/state/app-state';
import { colors } from '@/theme';

export default function Mas() {
  const { areaInfo, salir } = useApp();
  return (
    <Screen>
      <Group title="Tu área">
        <Row title={areaInfo!.nombre} subtitle={`Cuenta ${areaInfo!.usuario}`} leading={<Icon name="person" color={colors.text} />} />
      </Group>
      <Group>
        <Row title="Reporte del mes" subtitle="Lo que antes contabas a mano" leading={<Icon name="report" color={colors.text} />} onPress={() => router.push('/mes')} />
        <Row title="Reglas del área" subtitle="Adeudos, identificación y asistencia" leading={<Icon name="rules" color={colors.text} />} onPress={() => router.push('/reglas')} />
        <Row title="Ayuda" subtitle="Qué hacer sin conexión, sin credencial y más" leading={<Icon name="help" color={colors.text} />} onPress={() => router.push('/ayuda')} />
      </Group>
      <Group>
        <Row
          title="Cerrar sesión"
          leading={<Icon name="logout" color={colors.error} />}
          onPress={() => confirmar({ titulo: '¿Cerrar sesión?', texto: 'Tendrás que volver a escribir la contraseña del área.', si: 'Cerrar sesión', no: 'Seguir aquí', onSi: salir })}
        />
      </Group>
      <Pressable accessibilityRole="button" accessibilityHint="Solo para quien modera la prueba" onLongPress={() => router.push('/prueba')} delayLongPress={800}>
        <ThemedText variant="small" style={{ textAlign: 'center' }}>UniQR, prototipo 1.0</ThemedText>
      </Pressable>
    </Screen>
  );
}
