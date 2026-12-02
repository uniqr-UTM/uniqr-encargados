import { router } from 'expo-router';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { Group, Row } from '@/components/group';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { alumno, RELOJ } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { colors, radius, spacing } from '@/theme';

export default function Hoy() {
  const { activos, movimientosArea, porEnviar, areaInfo, asistencias } = useApp();
  const prestados = activos();
  const vencenHoy = prestados.filter((p) => p.vence.startsWith('hoy'));
  const enSala = asistencias.filter((a) => !a.salida);
  const abrir = (m: string) => router.push({ pathname: '/alumno/[matricula]', params: { matricula: m } });

  const cifras = [
    { n: prestados.length, t: 'prestados ahora' },
    areaInfo!.asistencia ? { n: enSala.length, t: 'en sala ahora' } : { n: vencenHoy.length, t: 'vencen hoy' },
    { n: porEnviar, t: 'por enviar' },
  ];

  return (
    <Screen>
      <ThemedText>{RELOJ.dia} · {areaInfo!.nombre}</ThemedText>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {cifras.map((c) => (
          <View key={c.t} accessible accessibilityLabel={`${c.n} ${c.t}`} style={{ flex: 1, padding: spacing.md, borderRadius: radius.md, borderCurve: 'continuous', backgroundColor: colors.surface }}>
            <ThemedText variant="title">{String(c.n)}</ThemedText>
            <ThemedText variant="small" style={{ color: colors.text }}>{c.t}</ThemedText>
          </View>
        ))}
      </View>

      {areaInfo!.asistencia ? (
        <Group title="En sala ahora">
          {enSala.length ? enSala.map((s) => (
            <Row key={s.id} title={alumno(s.matricula)!.nombre} subtitle={`Entró a las ${s.entrada}`} onPress={() => abrir(s.matricula)} />
          )) : <Row title="Nadie" subtitle="Nadie con horario obligatorio está en sala." />}
        </Group>
      ) : null}

      <Group title="Prestado ahora">
        {prestados.length ? prestados.map((p) => (
          <Row key={p.folio} title={p.material} subtitle={`${alumno(p.matricula)!.nombre} · ${p.folio}`} onPress={() => abrir(p.matricula)}>
            <Badge tone="neutral" label={`Vence ${p.vence}`} />
          </Row>
        )) : <Row title="Nada prestado" />}
      </Group>

      <Group title="Movimientos de hoy">
        {movimientosArea.map((m) => (
          <Row
            key={m.id}
            leading={<ThemedText variant="strong" style={{ minWidth: 48 }}>{m.hora}</ThemedText>}
            title={`${m.tipo} · ${alumno(m.matricula)!.nombre}`}
            subtitle={`${m.texto}${m.folio ? ` · ${m.folio}` : ''}`}
            onPress={() => abrir(m.matricula)}>
            {m.pendiente ? <Badge tone="review" label="Por enviar" /> : null}
          </Row>
        ))}
      </Group>
    </Screen>
  );
}
