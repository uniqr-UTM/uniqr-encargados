import { router } from 'expo-router';

import { Badge } from '@/components/badge';
import { Group, Row } from '@/components/group';
import { Screen } from '@/components/screen';
import { alumno } from '@/data/mock';
import { useApp } from '@/state/app-state';

export default function Pendientes() {
  const { reportesArea, adeudosArea, reporteDeAdeudo } = useApp();
  const reportes = reportesArea();
  const adeudos = adeudosArea();
  return (
    <Screen>
      <Group title={`Reportes de alumnos (${reportes.length})`} footer={reportes.length ? 'Un alumno dice que un registro está mal. Respóndele: verá tu respuesta en su app.' : undefined}>
        {reportes.length ? reportes.map((r) => (
          <Row
            key={r.folio}
            title={`${alumno(r.matricula)!.nombre}: «${r.motivo}»`}
            subtitle={`${r.folio} · Recibido ${r.recibido}`}
            label={`Responder el reporte ${r.folio} de ${alumno(r.matricula)!.nombre}`}
            onPress={() => router.push({ pathname: '/reporte/[folio]', params: { folio: r.folio } })}>
            <Badge tone="review" label="Sin responder" />
          </Row>
        )) : <Row title="Ninguno" subtitle="No hay reportes por responder." />}
      </Group>

      <Group title={`Adeudos de esta área (${adeudos.length})`} footer="Cuando el alumno reponga o devuelva el material, cierra el adeudo para que pueda pedir su constancia.">
        {adeudos.length ? adeudos.map((d) => (
          <Row
            key={d.folio}
            title={d.detalle}
            subtitle={`${alumno(d.matricula)!.nombre} · ${d.folio} · desde el ${d.desde}`}
            onPress={() => router.push({ pathname: '/adeudo/[folio]', params: { folio: d.folio } })}>
            {reporteDeAdeudo(d.folio) ? <Badge tone="review" label="El alumno lo reportó" /> : null}
          </Row>
        )) : <Row title="Ninguno" subtitle="Nadie debe material en esta área." />}
      </Group>
    </Screen>
  );
}
