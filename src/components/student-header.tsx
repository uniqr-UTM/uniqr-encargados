import { View } from 'react-native';

import type { Alumno } from '@/data/mock';
import { spacing } from '@/theme';

import { Badge } from './badge';
import { ThemedText } from './themed-text';

/** Datos mínimos del alumno: sin foto (H7). El encargado compara con la credencial física. */
export function StudentHeader({ a }: { a: Alumno }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <ThemedText variant="name" selectable>{a.nombre}</ThemedText>
      <ThemedText selectable>{a.matricula} · {a.carrera} · {a.semestre} semestre</ThemedText>
      <Badge tone={a.estatus === 'Baja en trámite' ? 'warning' : 'success'} label={a.estatus} />
    </View>
  );
}
