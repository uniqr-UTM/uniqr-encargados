import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Group, Row, TextLink } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { StudentHeader } from '@/components/student-header';
import { ThemedText } from '@/components/themed-text';
import { alumno, ESTADOS, RELOJ, tarjetero, type Alumno } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { spacing } from '@/theme';

const HORA = 10; // escenario: 10:42

export default function AlumnoEscaneado() {
  const { matricula, via } = useLocalSearchParams<{ matricula: string; via?: string }>();
  const a = alumno(matricula);
  if (!a) {
    return (
      <Screen footer={<Button title="Escanear otra" onPress={() => router.back()} />}>
        <Notice
          tone="error"
          title={`La matrícula ${matricula} no está en el padrón`}
          text="Puede ser de nuevo ingreso o haber un error en la credencial. No registres nada; pide al alumno que acuda a Servicios Escolares para que actualicen el padrón."
        />
      </Screen>
    );
  }
  return <Ficha a={a} via={via ?? 'qr'} />;
}

function Ficha({ a, via }: { a: Alumno; via: string }) {
  const app = useApp();
  const { areaInfo, reglasArea: reglas, sinConexion } = app;
  const [hecho, setHecho] = useState<string | null>(null);
  const adeudos = app.adeudosDe(a.matricula);
  const propios = adeudos.filter((d) => d.areaId === areaInfo!.id);
  const otros = adeudos.filter((d) => d.areaId !== areaInfo!.id);
  const activos = app.activos(a.matricula);
  const historial = app.historial(a.matricula).slice(0, 3);

  const bloqueo =
    a.estatus === 'Baja en trámite'
      ? 'Tiene baja en trámite: recibe lo que tenga prestado, pero no prestes más.'
      : reglas.bloquearConAdeudo && propios.length
        ? 'Debe material en esta área. Podrá pedir cuando se cierre el adeudo.'
        : undefined;

  // Asistencia (solo áreas que la llevan)
  const h = a.biblioteca;
  const sala = app.enSala(a.matricula);
  const hoy = app.asistenciaHoy(a.matricula).filter((x) => x.salida);
  const enHorario = !!h && HORA >= h.desde && HORA < h.hasta;
  const pideEntrada = areaInfo!.asistencia && !sala && (enHorario || (!reglas.soloHorario && !hoy.length));

  const registrar = (tipo: 'entrada' | 'salida') => {
    if (tipo === 'entrada') app.entrada(a.matricula);
    else app.salida(a.matricula);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setHecho(`${tipo === 'entrada' ? 'Entrada' : 'Salida'} registrada a las 10:${String(Math.min(app.minuto + 1, 59)).padStart(2, '0')}.${sinConexion ? ' Se enviará al volver la conexión.' : ''}`);
  };

  const prestar = () => router.push({ pathname: '/prestar/[matricula]', params: { matricula: a.matricula, via } });
  const footer = hecho ? (
    <Button title="Escanear siguiente" onPress={() => router.back()} />
  ) : pideEntrada ? (
    <>
      <Button title="Registrar entrada" onPress={() => registrar('entrada')} />
      <Button variant="secondary" title={`Prestar ${areaInfo!.material}`} disabled={!!bloqueo} onPress={prestar} />
    </>
  ) : (
    <>
      <Button title={`Prestar ${areaInfo!.material}`} disabled={!!bloqueo} accessibilityHint={bloqueo} onPress={prestar} />
      {bloqueo ? <ThemedText variant="small">{bloqueo}</ThemedText> : null}
    </>
  );

  return (
    <Screen footer={footer}>
      <StudentHeader a={a} />

      {hecho ? <Notice tone="success" text={hecho} /> : null}

      {via !== 'qr' ? (
        <Notice
          tone="info"
          title={via === 'oficial' ? 'Se identificó con otra identificación oficial' : 'Credencial con código ilegible'}
          text={via === 'oficial' ? 'Compara la foto con la persona. Quedará anotado en el registro.' : 'Compara la foto y el resello. Sugiérele reponer la credencial en Servicios Escolares.'}
        />
      ) : null}

      {propios.map((d) => {
        const rep = app.reporteDeAdeudo(d.folio);
        return (
          <Notice key={d.folio} tone="error" title={`Debe material aquí: ${d.detalle}`} text={`Desde el ${d.desde} (${d.folio}). Para cerrarlo: ${d.solucion.toLowerCase()}.`}>
            {rep ? (
              <TextLink label={`Tiene un reporte sin responder (${rep.folio})`} onPress={() => router.push({ pathname: '/reporte/[folio]', params: { folio: rep.folio } })} />
            ) : null}
            <Button variant="secondary" title="Ya lo resolvió: cerrar adeudo" onPress={() => router.push({ pathname: '/adeudo/[folio]', params: { folio: d.folio } })} style={{ alignSelf: 'flex-start' }} />
          </Notice>
        );
      })}

      {sinConexion ? (
        <Notice tone="info" icon="offline" text="Sin conexión: no se pudo revisar si debe en otras áreas. Los datos de esta área son de hoy, 10:42." />
      ) : reglas.avisarOtrasAreas && otros.length ? (
        <Notice
          tone="warning"
          title={`Tiene ${otros.length === 1 ? 'un adeudo' : `${otros.length} adeudos`} en ${[...new Set(otros.map((o) => o.area))].join(' y ')}`}
          text="Puedes atenderlo aquí: el adeudo es de otra área. No podrá obtener su constancia de no adeudo hasta cerrarlo."
        />
      ) : null}

      {bloqueo && !propios.length ? <Notice tone="warning" text={bloqueo} /> : null}

      {areaInfo!.asistencia ? (
        <Group title="Asistencia" footer={h ? `Lleva ${h.horas} de ${h.meta} horas este semestre.` : undefined}>
          <Row
            title={
              sala ? `En sala desde las ${sala.entrada}`
                : h ? `Horario obligatorio: ${h.horario}`
                  : 'Sin horario obligatorio'
            }
            subtitle={
              sala ? undefined
                : hoy.length ? `Hoy ya cumplió: de ${hoy[0].entrada} a ${hoy[0].salida}.`
                  : enHorario ? 'Está dentro de su horario: registra su entrada.'
                    : reglas.soloHorario ? 'No necesita registrarse: está fuera de su horario obligatorio.' : 'Puede registrar una visita voluntaria.'
            }>
            {sala ? <Button variant="secondary" title="Registrar salida" onPress={() => registrar('salida')} style={{ alignSelf: 'flex-start' }} /> : null}
          </Row>
        </Group>
      ) : null}

      <Group title={activos.length ? `Tiene prestado aquí (${activos.length})` : 'Tiene prestado aquí'}>
        {activos.length ? (
          activos.map((p) => (
            <Row key={p.folio} title={p.material} subtitle={`${p.folio} · Prestado ${p.prestado} · Vence ${p.vence}${p.dejo ? ` · Dejó: ${p.dejo}` : ''}`}>
              <Button variant="secondary" title="Recibir" accessibilityHint={`Registrar la devolución de ${p.material}`} onPress={() => router.push({ pathname: '/recibir/[folio]', params: { folio: p.folio } })} style={{ alignSelf: 'flex-start' }} />
            </Row>
          ))
        ) : (
          <Row title="Nada" subtitle={`No tiene ${areaInfo!.material} prestado en ${areaInfo!.nombre}.`} />
        )}
      </Group>

      {historial.length ? (
        <Group title="Últimos movimientos aquí">
          {historial.map((p) => (
            <Row key={p.folio} title={p.material} subtitle={p.anulado ? `${p.folio} · Anulado: ${p.anulado}` : `${p.folio} · Devuelto ${p.devuelto}`}>
              {p.devolucion ? <Badge tone={p.devolucion === 'bueno' ? 'success' : 'error'} label={ESTADOS[p.devolucion]} /> : null}
            </Row>
          ))}
        </Group>
      ) : null}

      {areaInfo!.tarjetero && activos.some((p) => p.dejo) ? (
        <ThemedText variant="small">Su identificación está en el tarjetero, sección {tarjetero(a.nombre)}. Devuélvela cuando entregue todo.</ThemedText>
      ) : null}
      <View style={{ height: spacing.xs }} />
      <ThemedText variant="small">{RELOJ.dia}, 10:{String(app.minuto).padStart(2, '0')}</ThemedText>
    </Screen>
  );
}
