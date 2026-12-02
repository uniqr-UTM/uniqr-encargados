import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { FormScrollView } from '@/components/keyboard';
import { Notice } from '@/components/notice';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/state/app-state';
import { colors, maxWidth, radius, spacing } from '@/theme';

export default function Login() {
  const { entrar } = useApp();
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [ver, setVer] = useState(false);
  const [errores, setErrores] = useState<{ usuario?: string; password?: string; general?: string }>({});
  const [entrando, setEntrando] = useState(false);

  const enviar = async () => {
    const e = { usuario: usuario.trim() ? undefined : 'Escribe el usuario del área.', password: password ? undefined : 'Escribe la contraseña.' };
    setErrores(e);
    if (e.usuario || e.password) return;
    setEntrando(true);
    const r = await entrar(usuario, password);
    setEntrando(false);
    if (r !== 'ok') setErrores({ general: 'El usuario o la contraseña no coinciden. Si no los recuerdas, pídelos a Servicios Escolares.' });
  };

  return (
    <FormScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.xl, width: '100%', maxWidth, alignSelf: 'center' }}>
      <View style={{ gap: spacing.sm }}>
        <View style={{ alignSelf: 'flex-start', backgroundColor: colors.primary, borderRadius: radius.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>
          <ThemedText variant="heading" style={{ color: colors.onPrimary }}>UniQR</ThemedText>
        </View>
        <ThemedText variant="title">Encargados de área</ThemedText>
        <ThemedText>Registra préstamos, devoluciones y asistencias escaneando la credencial.</ThemedText>
      </View>
      {errores.general ? <Notice tone="error" text={errores.general} /> : null}
      <Field
        label="Usuario del área"
        help="Ej. lab.electronica o biblioteca"
        value={usuario}
        onChangeText={(t) => { setUsuario(t); setErrores({}); }}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        error={errores.usuario}
        returnKeyType="next"
      />
      <Field
        label="Contraseña"
        value={password}
        onChangeText={(t) => { setPassword(t); setErrores({}); }}
        secureTextEntry={!ver}
        autoComplete="current-password"
        error={errores.password}
        onSubmitEditing={enviar}
        trailing={
          <Pressable accessibilityRole="button" accessibilityLabel={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'} onPress={() => setVer(!ver)} style={{ padding: spacing.sm }}>
            <ThemedText variant="smallStrong" style={{ color: colors.primary }}>{ver ? 'Ocultar' : 'Mostrar'}</ThemedText>
          </Pressable>
        }
      />
      <Button title="Entrar" loadingTitle="Entrando…" loading={entrando} onPress={enviar} />
      <ThemedText variant="small">Cada registro queda a nombre del área con la hora. Servicios Escolares puede consultarlo.</ThemedText>
    </FormScrollView>
  );
}
