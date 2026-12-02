import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '@/state/app-state';
import { colors, maxWidth, spacing } from '@/theme';

import { Icon } from './icon';
import { FormScrollView } from './keyboard';
import { ThemedText } from './themed-text';

/**
 * Contenedor común: estado de la conexión arriba (H1) y, si hay, la acción principal fija al pie,
 * al alcance del pulgar (uso con una mano en el mostrador).
 */
export function Screen({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Conexion />
      <FormScrollView
        bottomOffset={spacing.xxl}
        style={{ flex: 1 }}
        // En web, la zona desplazable debe poder recibir el foco del teclado (WCAG 2.1.1).
        {...(process.env.EXPO_OS === 'web' ? { tabIndex: 0 } : {})}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.xl, width: '100%', maxWidth, alignSelf: 'center' }}>
        {children}
      </FormScrollView>
      {footer ? (
        <View style={{ borderTopWidth: 1, borderColor: colors.separator, backgroundColor: colors.background, paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.md + insets.bottom }}>
          <View style={{ width: '100%', maxWidth, alignSelf: 'center', gap: spacing.sm }}>{footer}</View>
        </View>
      ) : null}
    </View>
  );
}

export function Conexion() {
  const { sinConexion, porEnviar } = useApp();
  if (!sinConexion) {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.lg, paddingVertical: spacing.xs, backgroundColor: colors.successSoft }}>
        <Icon name="online" color={colors.success} size={16} />
        <ThemedText variant="smallStrong" style={{ color: colors.success }}>En línea</ThemedText>
      </View>
    );
  }
  return (
    <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, backgroundColor: colors.warningSoft, borderLeftWidth: 4, borderLeftColor: colors.warningAccent }}>
      <Icon name="offline" color={colors.warning} size={20} />
      <ThemedText variant="smallStrong" style={{ color: colors.warning, flex: 1 }}>
        Sin conexión. Puedes seguir registrando{porEnviar ? `: ${porEnviar} ${porEnviar === 1 ? 'registro' : 'registros'} por enviar` : ''}.
      </ThemedText>
    </View>
  );
}
