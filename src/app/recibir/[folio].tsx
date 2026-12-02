import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Error, RadioList } from '@/components/choice';
import { Fact, Group } from '@/components/group';
import { Field } from '@/components/field';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { alumno, tarjetero, type EstadoDevolucion } from '@/data/mock';
import { useApp } from '@/state/app-state';

type Solucion = 'reponer' | 'reparar' | 'devolver';
const SOLUCIONES: Record<Solucion, string> = {
  reponer: 'Reponer una pieza con las mismas especificaciones',
  reparar: 'Pagar o hacer la reparación',
  devolver: 'Devolver lo que falta',
};

export default function Recibir() {
  const { folio } = useLocalSearchParams<{ folio: string }>();
  const { prestamos, recibir, areaInfo, sinConexion } = useApp();
  const p = prestamos.find((x) => x.folio === folio)!;
  const a = alumno(p.matricula)!;
  const [estado, setEstado] = useState<EstadoDevolucion | null>(null);
  const [nota, setNota] = useState('');
  const [solucion, setSolucion] = useState<Solucion | null>(null);
  const [error, setError] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [hecho, setHecho] = useState<{ adeudo?: string } | null>(null);

  const conAdeudo = !!estado && estado !== 'bueno';
  const falta = !estado ? 'Elige cómo lo devuelve.' : conAdeudo && !nota.trim() ? 'Describe qué pasó.' : conAdeudo && !solucion ? 'Elige qué debe hacer el alumno.' : undefined;

  const registrar = async () => {
    if (falta) return setError(true);
    setEnviando(true);
    const adeudo = await recibir({ folio: p.folio, estado: estado!, nota: nota.trim(), solucion: solucion ? SOLUCIONES[solucion] : '' });
    setEnviando(false);
    Haptics.notificationAsync(adeudo ? Haptics.NotificationFeedbackType.Warning : Haptics.NotificationFeedbackType.Success);
    setHecho({ adeudo });
  };

  if (hecho) {
    return (
      <Screen footer={<Button title="Escanear siguiente" onPress={() => router.dismissTo('/')} />}>
        {hecho.adeudo ? (
          <Notice tone="warning" title={`Devolución registrada con adeudo ${hecho.adeudo}`} text={`${a.nombre} no podrá pedir ${areaInfo!.material} aquí ni obtener su constancia de no adeudo hasta cerrarlo. Lo verá en su app, con lo que debe hacer.`} />
        ) : (
          <Notice tone="success" title="Devolución registrada" text={`${p.material}, en buen estado.${sinConexion ? ' Se enviará al volver la conexión.' : ''}`} />
        )}
        {p.dejo ? <Notice tone="info" title={`Devuélvele ${p.dejo === 'Credencial' ? 'su credencial' : 'su identificación'}`} text={`Tarjetero, sección ${tarjetero(a.nombre)}.`} /> : null}
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <>
          <Button title={conAdeudo ? 'Registrar devolución y adeudo' : 'Registrar devolución'} loading={enviando} loadingTitle="Registrando…" onPress={registrar} />
          {error && falta ? <Error text={falta} /> : null}
        </>
      }>
      <Group>
        <Fact label={p.folio} value={p.material} />
        <Fact label="Alumno" value={a.nombre} />
        <Fact label="Al prestarlo" value={`${p.entrega}, ${p.prestado}`} />
      </Group>

      <RadioList<EstadoDevolucion>
        label="¿Cómo lo devuelve?"
        value={estado}
        onChange={(v) => { setEstado(v); setError(false); }}
        options={[
          { value: 'bueno', label: 'En buen estado', icon: 'check' },
          { value: 'danado', label: 'Con daño', help: 'Roto, astillado, despostillado o no funciona.', icon: 'warning' },
          { value: 'incompleto', label: 'Incompleto', help: 'Falta una pieza o un accesorio.', icon: 'warning' },
          { value: 'no-devuelto', label: 'No lo devuelve', help: 'Lo perdió o no lo trae.', icon: 'error' },
        ]}
      />

      {conAdeudo ? (
        <>
          <Field label="¿Qué pasó?" value={nota} onChangeText={(t) => { setNota(t); setError(false); }} placeholder="Ej. la pantalla tiene una grieta" multiline />
          <RadioList<Solucion>
            label="¿Qué debe hacer para cerrar el adeudo?"
            value={solucion}
            onChange={(v) => { setSolucion(v); setError(false); }}
            options={(Object.keys(SOLUCIONES) as Solucion[]).map((k) => ({ value: k, label: SOLUCIONES[k] }))}
          />
          <ThemedText variant="small">Se registrará un adeudo. El alumno lo verá en su app y podrá reportarlo si no está de acuerdo.</ThemedText>
        </>
      ) : null}
    </Screen>
  );
}
