import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Error, RadioList } from '@/components/choice';
import { Fact, Group, TextLink } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { alumno } from '@/data/mock';
import { useApp } from '@/state/app-state';

type Como = 'repuso' | 'devolvio' | 'pago';
const COMO: Record<Como, string> = {
  repuso: 'Repuso una pieza igual',
  devolvio: 'Devolvió el material',
  pago: 'Pagó o hizo la reparación',
};

export default function Adeudo() {
  const { folio } = useLocalSearchParams<{ folio: string }>();
  const { adeudos, cerrarAdeudo, reporteDeAdeudo } = useApp();
  const d = adeudos.find((x) => x.folio === folio)!;
  const a = alumno(d.matricula)!;
  const rep = reporteDeAdeudo(d.folio);
  const [como, setComo] = useState<Como | null>(null);
  const [error, setError] = useState(false);

  if (d.resuelto) {
    return (
      <Screen footer={<Button title="Listo" onPress={() => router.back()} />}>
        <Notice tone="success" title={`Adeudo ${d.folio} cerrado`} text={`${a.nombre} ya puede pedir material aquí. Si no tiene otros adeudos, puede pedir su constancia de no adeudo.`} />
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <>
          <Button title="Cerrar adeudo" onPress={() => (como ? cerrarAdeudo(d.folio, COMO[como]) : setError(true))} />
          {error && !como ? <Error text="Elige cómo lo resolvió." /> : null}
        </>
      }>
      <Group>
        <Fact label="Alumno" value={a.nombre} />
        <Fact label="Matrícula" value={a.matricula} />
        <Fact label="Adeudo" value={d.detalle} />
        <Fact label="Desde" value={d.desde} />
        <Fact label="Para cerrarlo" value={d.solucion} />
      </Group>
      {rep ? (
        <Notice tone="warning" title={`El alumno lo reportó (${rep.folio})`} text={`Dice: «${rep.motivo}». Si tiene razón, responde el reporte: así también verá la explicación.`}>
          <TextLink label="Responder el reporte" onPress={() => router.replace({ pathname: '/reporte/[folio]', params: { folio: rep.folio } })} />
        </Notice>
      ) : null}
      <RadioList<Como>
        label="¿Cómo lo resolvió?"
        value={como}
        onChange={(v) => { setComo(v); setError(false); }}
        options={(Object.keys(COMO) as Como[]).map((k) => ({ value: k, label: COMO[k] }))}
      />
      <ThemedText variant="small">Revisa el material antes de cerrar. Queda registrado a nombre del área.</ThemedText>
    </Screen>
  );
}
