import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Error, RadioList } from '@/components/choice';
import { Fact, Group } from '@/components/group';
import { Field } from '@/components/field';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { alumno, ESTADOS } from '@/data/mock';
import { useApp } from '@/state/app-state';

type Decision = 'procede' | 'no-procede';

export default function Reporte() {
  const { folio } = useLocalSearchParams<{ folio: string }>();
  const { reportes, prestamos, adeudos, responder } = useApp();
  const r = reportes.find((x) => x.folio === folio)!;
  const a = alumno(r.matricula)!;
  const p = prestamos.find((x) => x.folio === r.prestamo);
  const ad = adeudos.find((x) => x.folio === r.adeudo);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [texto, setTexto] = useState('');
  const [error, setError] = useState(false);

  if (r.respuesta) {
    return (
      <Screen footer={<Button title="Volver a Pendientes" onPress={() => router.back()} />}>
        <Notice tone="success" title="Respuesta enviada" text={r.respuesta.procede ? `Corregiste el registro${r.adeudo ? ` y se cerró el adeudo ${r.adeudo}` : ''}.` : 'El registro se mantiene.'} />
        <ThemedText>Tu respuesta: «{r.respuesta.texto}». {a.nombre} la verá en su app.</ThemedText>
      </Screen>
    );
  }

  const falta = !decision ? 'Elige si tiene razón.' : decision === 'no-procede' && texto.trim().length < 15 ? 'Explica por qué se mantiene (al menos una frase).' : undefined;
  const enviar = () => {
    if (falta) return setError(true);
    responder(r.folio, decision === 'procede', texto.trim() || 'Revisamos el registro y tienes razón. Ya está corregido.');
  };

  return (
    <Screen
      footer={
        <>
          <Button title="Enviar respuesta" onPress={enviar} />
          {error && falta ? <Error text={falta} /> : null}
        </>
      }>
      <Group title={`${r.folio} · ${a.nombre}`}>
        <Fact label="Motivo" value={r.motivo} />
        <Fact label="Recibido" value={r.recibido} />
      </Group>
      <ThemedText selectable>«{r.detalle}»</ThemedText>

      <Group title="El registro que reporta">
        {p ? <Fact label={p.folio} value={p.material} /> : null}
        {p ? <Fact label="Prestado" value={p.prestado} /> : null}
        {p?.devolucion ? <Fact label="Se registró" value={`${ESTADOS[p.devolucion]}, ${p.devuelto}`} /> : null}
        {ad ? <Fact label="Adeudo" value={`${ad.folio}: ${ad.detalle}`} /> : null}
      </Group>
      <ThemedText variant="small">Antes de responder, revisa el material, el inventario o pregunta a quien estaba de turno.</ThemedText>

      <RadioList<Decision>
        label="¿Tiene razón?"
        value={decision}
        onChange={(v) => { setDecision(v); setError(false); }}
        options={[
          { value: 'procede', label: 'Sí: corregir el registro', help: r.adeudo ? `Se cierra el adeudo ${r.adeudo} y podrá pedir material y su constancia.` : 'Se corrige el registro.' },
          { value: 'no-procede', label: 'No: el registro se mantiene', help: 'Explícale por qué y qué debe hacer.' },
        ]}
      />
      <Field
        label={decision === 'no-procede' ? 'Explícale por qué (obligatorio)' : 'Mensaje para el alumno (opcional)'}
        value={texto}
        onChangeText={(t) => { setTexto(t); setError(false); }}
        multiline
        placeholder={decision === 'no-procede' ? 'Ej. La punta no está en el inventario; búscala o repón una igual.' : 'Ej. La encontramos en el cajón; ya está corregido.'}
      />
    </Screen>
  );
}
