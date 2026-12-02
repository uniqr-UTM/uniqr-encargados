import { Share } from 'react-native';

import { Button } from '@/components/button';
import { Fact, Group } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { MES } from '@/data/mock';
import { useApp } from '@/state/app-state';

export default function Mes() {
  const { areaInfo } = useApp();
  const r = MES[areaInfo!.id];
  const compartir = () => {
    const csv = r.tablas.flatMap((t) => [t.titulo, ...t.filas.map(([k, v]) => `"${k}",${v}`), '']).join('\n');
    Share.share({ title: r.titulo, message: `${r.titulo}\n\n${csv}` });
  };
  return (
    <Screen footer={<Button title="Compartir para Excel" onPress={compartir} />}>
      <ThemedText variant="heading">{r.titulo}</ThemedText>
      <ThemedText>{r.nota}</ThemedText>
      <Notice tone="info" text="Cifras de ejemplo para la prueba. En el sistema real se calculan con los registros de UniQR." />
      {r.tablas.map((t) => (
        <Group key={t.titulo} title={t.titulo} footer={`Total: ${t.filas.reduce((s, [, v]) => s + v, 0)}`}>
          {t.filas.map(([k, v]) => <Fact key={k} label={k} value={String(v)} />)}
        </Group>
      ))}
    </Screen>
  );
}
