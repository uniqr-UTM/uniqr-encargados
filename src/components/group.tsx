import { Children, isValidElement, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, spacing, touch } from '@/theme';

import { Icon } from './icon';
import { ThemedText } from './themed-text';

/** Sección con título, acción opcional y filas agrupadas con separadores finos. */
export function Group({ title, action, children, footer }: {
  title?: string;
  action?: { label: string; onPress: () => void };
  children: ReactNode;
  footer?: string;
}) {
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <View style={{ gap: spacing.sm }}>
      {title ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <ThemedText variant="heading" style={{ flexShrink: 1 }}>{title}</ThemedText>
          {action ? <TextLink label={action.label} onPress={action.onPress} /> : null}
        </View>
      ) : null}
      <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, borderCurve: 'continuous', overflow: 'hidden' }}>
        {items.map((c, i) => (
          <View key={c.key} style={i > 0 && { borderTopWidth: 1, borderTopColor: colors.separator }}>{c}</View>
        ))}
      </View>
      {footer ? <ThemedText variant="small">{footer}</ThemedText> : null}
    </View>
  );
}

export function TextLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      style={({ pressed }) => ({ minHeight: touch, justifyContent: 'center', opacity: pressed ? 0.6 : 1 })}>
      <ThemedText variant="strong" style={{ color: colors.primary, textDecorationLine: 'underline' }}>{label}</ThemedText>
    </Pressable>
  );
}

/** Fila tocable (con flecha) o solo informativa si no hay onPress. */
export function Row({ title, subtitle, onPress, leading, children, label }: {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  leading?: ReactNode;
  children?: ReactNode;
  label?: string;
}) {
  const body = (
    <>
      {leading}
      <View style={{ flex: 1, gap: spacing.xs }}>
        <ThemedText variant="strong">{title}</ThemedText>
        {subtitle ? <ThemedText variant="small">{subtitle}</ThemedText> : null}
        {children}
      </View>
      {onPress ? <Icon name="chevron" color={colors.textSecondary} /> : null}
    </>
  );
  if (!onPress) return <View style={styles.row}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.pressed }]}>
      {body}
    </Pressable>
  );
}

/** Par dato–valor de las pantallas de detalle. */
export function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.row, { minHeight: touch, flexWrap: 'wrap', justifyContent: 'space-between' }]}>
      <ThemedText style={{ color: colors.textSecondary }}>{label}</ThemedText>
      <ThemedText selectable variant="strong" style={{ flexShrink: 1 }}>{value}</ThemedText>
    </View>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <>
      {items.map((s, i) => (
        <View key={s} style={[styles.row, { minHeight: touch }]}>
          <ThemedText variant="strong" style={{ color: colors.primary, minWidth: 20 }}>{`${i + 1}.`}</ThemedText>
          <ThemedText style={{ flex: 1 }}>{s}</ThemedText>
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
});
