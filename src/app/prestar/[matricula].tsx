import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { Button } from '@/components/button';
import { CheckList, Error, RadioList } from '@/components/choice';
import { Field } from '@/components/field';
import { Icon } from '@/components/icon';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { alumno, normalizar, tarjetero } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { colors, spacing } from '@/theme';

type Entrega = 'bueno' | 'detalle';
type Deja = 'Credencial' | 'Otra identificación oficial';

export default function Prestar() {
  const { matricula, via } = useLocalSearchParams<{ matricula: string; via?: string }>();
  const a = alumno(matricula)!;
  const { areaInfo: area, prestar, anular, sinConexion } = useApp();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<string[]>([]);
  const [entrega, setEntrega] = useState<Entrega | null>(null);
  const [detalle, setDetalle] = useState('');
  const [plazo, setPlazo] = useState(area!.plazos[0].id);
  const [deja, setDeja] = useState<Deja | null>(via === 'oficial' ? 'Otra identificación oficial' : null);
  const [error, setError] = useState<string>();
  const [enviando, setEnviando] = useState(false);
  const [folios, setFolios] = useState<string[] | null>(null);

  const libro = area!.material === 'libro';
  const lista = area!.catalogo.filter((c) => !q || normalizar(c.nombre).includes(normalizar(q)) || sel.includes(c.nombre));
  const falta = !sel.length
    ? `Elige al menos un ${area!.material}.`
    : !entrega ? 'Indica cómo lo entregas.'
      : entrega === 'detalle' && !detalle.trim() ? 'Describe el detalle que tiene.'
        : area!.tarjetero && !deja ? 'Indica qué identificación deja.'
          : undefined;

  const registrar = async () => {
    if (falta) return setError(falta);
    setEnviando(true);
    const f = await prestar({
      matricula: a.matricula, materiales: sel, plazo,
      entrega: entrega === 'bueno' ? 'En buen estado' : `Con detalle: ${detalle.trim()}`,
      sinCredencial: via === 'qr' ? undefined : via === 'oficial' ? 'Identificación oficial' : 'Credencial sin QR legible',
      dejo: deja ?? undefined,
    });
    setEnviando(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setFolios(f);
  };

  if (folios) {
    const p = area!.plazos.find((x) => x.id === plazo)!;
    return (
      <Screen
        footer={
          <>
            <Button title="Escanear siguiente" onPress={() => router.dismissTo('/')} />
            <Button variant="text" title="Deshacer este préstamo" onPress={() => { folios.forEach((f) => anular(f, 'Deshecho al registrar')); router.back(); }} />
          </>
        }>
        <Notice
          tone="success"
          title={folios.length === 1 ? `Préstamo ${folios[0]} registrado` : `${folios.length} préstamos registrados`}
          text={`${sel.join(', ')} para ${a.nombre}. Vence ${p.vence}.${sinConexion ? ' Se enviará al volver la conexión.' : ''}`}
        />
        {area!.tarjetero && deja ? (
          <Notice tone="info" title={`Tarjetero: sección ${tarjetero(a.nombre)}`} text={`Guarda ${deja === 'Credencial' ? 'su credencial' : 'su identificación'} hasta que devuelva el libro.`} />
        ) : null}
        <ThemedText variant="small">{a.nombre} lo verá en su app, en Historial.</ThemedText>
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <>
          <Button title={sel.length > 1 ? `Registrar ${sel.length} préstamos` : 'Registrar préstamo'} loading={enviando} loadingTitle="Registrando…" onPress={registrar} />
          {error && falta ? <Error text={falta} /> : null}
        </>
      }>
      <ThemedText variant="strong">{a.nombre} · {a.matricula}</ThemedText>

      <Field
        label={libro ? '¿Qué libro?' : '¿Qué material?'}
        placeholder={libro ? 'Título o autor' : 'Buscar en el inventario'}
        value={q}
        onChangeText={setQ}
        trailing={q ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Borrar búsqueda" onPress={() => setQ('')} style={{ padding: spacing.xs }}>
            <Icon name="clear" color={colors.textSecondary} />
          </Pressable>
        ) : null}
      />
      {lista.length ? (
        <CheckList
          label={libro ? 'Libros' : 'Material'}
          value={sel}
          onChange={(v) => { setSel(v); setError(undefined); }}
          options={lista.map((c) => ({
            value: c.nombre, label: c.nombre,
            help: c.disponibles ? `${c.disponibles} disponibles` : undefined,
            disabled: c.disponibles ? undefined : 'Sin existencias: todos están prestados.',
          }))}
        />
      ) : (
        <ThemedText>No hay nada que coincida con «{q}». Revisa la escritura.</ThemedText>
      )}

      <RadioList<Entrega>
        label="Revísalo con el alumno: ¿cómo lo entregas?"
        value={entrega}
        onChange={(v) => { setEntrega(v); setError(undefined); }}
        options={[
          { value: 'bueno', label: 'En buen estado', icon: 'check' },
          { value: 'detalle', label: 'Con algún detalle', help: 'Un rayón, una pieza floja… Así no se le cobra al devolverlo.', icon: 'warning' },
        ]}
      />
      {entrega === 'detalle' ? (
        <Field label="¿Qué detalle tiene?" value={detalle} onChangeText={setDetalle} placeholder="Ej. perilla de volumen floja" multiline />
      ) : null}

      <RadioList
        label="¿Hasta cuándo?"
        value={plazo}
        onChange={setPlazo}
        options={area!.plazos.map((p, i) => ({ value: p.id, label: p.label, help: `Vence ${p.vence}${i === 0 ? ' · el habitual' : ''}` }))}
      />

      {area!.tarjetero ? (
        <RadioList<Deja>
          label="¿Qué identificación deja?"
          value={deja}
          onChange={(v) => { setDeja(v); setError(undefined); }}
          options={[
            { value: 'Credencial', label: 'Su credencial', help: via === 'oficial' ? 'No la trae: se identificó con otra.' : undefined, disabled: via === 'oficial' ? 'No trae credencial.' : undefined },
            { value: 'Otra identificación oficial', label: 'Otra identificación oficial con foto', help: 'INE, licencia o pasaporte.' },
          ]}
        />
      ) : null}
    </Screen>
  );
}
