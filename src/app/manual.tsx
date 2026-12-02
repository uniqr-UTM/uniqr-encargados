import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { RadioList } from '@/components/choice';
import { Field } from '@/components/field';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/state/app-state';

type Id = 'credencial' | 'oficial';

export default function Manual() {
  const { reglasArea } = useApp();
  const [matricula, setMatricula] = useState('');
  const [id, setId] = useState<Id | null>(null);
  const [errores, setErrores] = useState<{ matricula?: string; id?: string }>({});

  const continuar = () => {
    const e = {
      matricula: matricula.length === 10 ? undefined : `La matrícula tiene 10 dígitos; escribiste ${matricula.length}.`,
      id: id ? undefined : 'Elige con qué se identifica.',
    };
    setErrores(e);
    if (e.matricula || e.id) return;
    router.replace({ pathname: '/alumno/[matricula]', params: { matricula, via: id === 'credencial' ? 'qr-ilegible' : 'oficial' } });
  };

  return (
    <Screen footer={<Button title="Continuar" onPress={continuar} />}>
      <ThemedText>Sin identificación no se registra nada. Así nadie puede pedir material a nombre de otro.</ThemedText>
      <Field
        label="Matrícula"
        value={matricula}
        onChangeText={(t) => { setMatricula(t.replace(/\D/g, '').slice(0, 10)); setErrores((e) => ({ ...e, matricula: undefined })); }}
        keyboardType="number-pad"
        maxLength={10}
        placeholder="10 dígitos"
        error={errores.matricula}
        autoFocus
      />
      <RadioList<Id>
        label="¿Con qué se identifica?"
        value={id}
        error={errores.id}
        onChange={(v) => { setId(v); setErrores((e) => ({ ...e, id: undefined })); }}
        options={[
          { value: 'credencial', label: 'Su credencial, pero el código no se lee', help: 'Revisa la foto y el resello.' },
          {
            value: 'oficial', label: 'Otra identificación oficial con foto', help: 'INE, licencia o pasaporte.',
            disabled: reglasArea.sinCredencial ? undefined : 'Esta área no la acepta. Se cambia en Más › Reglas del área.',
          },
        ]}
      />
    </Screen>
  );
}
