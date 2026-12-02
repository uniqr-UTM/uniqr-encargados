import { Pressable, View } from 'react-native';

import { colors, radius, spacing, touch } from '@/theme';

import { Icon, type IconName } from './icon';
import { ThemedText } from './themed-text';

type Option<T> = { value: T; label: string; help?: string; icon?: IconName; disabled?: string };

/** Opciones grandes de selección única, sin preselección (H5). */
export function RadioList<T extends string>({ label, options, value, onChange, error }: {
  label: string; options: Option<T>[]; value: T | null; onChange: (v: T) => void; error?: string;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ gap: spacing.sm }}>
      <ThemedText variant="heading">{label}</ThemedText>
      {options.map((o) => (
        <Opcion key={o.value} o={o} sel={o.value === value} multiple={false} onPress={() => onChange(o.value)} />
      ))}
      {error ? <Error text={error} /> : null}
    </View>
  );
}

/** Selección múltiple con casillas. Las opciones deshabilitadas dicen por qué (H9). */
export function CheckList<T extends string>({ label, options, value, onChange }: {
  label: string; options: Option<T>[]; value: T[]; onChange: (v: T[]) => void;
}) {
  return (
    <View accessibilityLabel={label} style={{ gap: spacing.sm }}>
      {options.map((o) => {
        const sel = value.includes(o.value);
        return <Opcion key={o.value} o={o} sel={sel} multiple onPress={() => onChange(sel ? value.filter((v) => v !== o.value) : [...value, o.value])} />;
      })}
    </View>
  );
}

function Opcion<T>({ o, sel, multiple, onPress }: { o: Option<T>; sel: boolean; multiple: boolean; onPress: () => void }) {
  const off = !!o.disabled;
  return (
    <Pressable
      accessibilityRole={multiple ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: sel, disabled: off }}
      aria-checked={sel}
      accessibilityHint={o.disabled}
      disabled={off}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: touch + 8, padding: spacing.md, borderRadius: radius.md, borderCurve: 'continuous',
        borderWidth: sel ? 2 : 1, borderColor: sel ? colors.primary : off ? colors.separator : colors.control,
        backgroundColor: sel ? colors.primarySoft : pressed ? colors.pressed : colors.background, opacity: off ? 0.7 : 1,
      })}>
      <View style={{ width: 24, height: 24, borderRadius: multiple ? 4 : 12, borderWidth: 2, borderColor: sel ? colors.primary : colors.control, backgroundColor: sel && multiple ? colors.primary : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {sel ? multiple ? <ThemedText style={{ color: colors.onPrimary, fontSize: 16, lineHeight: 18 }}>✓</ThemedText> : <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: colors.primary }} /> : null}
      </View>
      {o.icon ? <Icon name={o.icon} color={colors.text} /> : null}
      <View style={{ flex: 1, gap: 2 }}>
        <ThemedText variant="strong">{o.label}</ThemedText>
        {o.help ? <ThemedText variant="small">{o.help}</ThemedText> : null}
        {o.disabled ? <ThemedText variant="small" style={{ color: colors.error }}>{o.disabled}</ThemedText> : null}
      </View>
    </Pressable>
  );
}

export function Error({ text }: { text: string }) {
  return (
    <View accessibilityLiveRegion="assertive" style={{ flexDirection: 'row', gap: spacing.xs }}>
      <Icon name="error" color={colors.error} size={20} />
      <ThemedText variant="small" style={{ color: colors.error, flex: 1 }}>{text}</ThemedText>
    </View>
  );
}
