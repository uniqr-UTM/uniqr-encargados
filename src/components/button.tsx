import { ActivityIndicator, Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, spacing, touch } from '@/theme';

import { ThemedText } from './themed-text';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'text' | 'destructive';
  loading?: boolean;
  loadingTitle?: string;
  disabled?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, onPress, variant = 'primary', loading, loadingTitle, disabled, accessibilityHint, style }: Props) {
  const off = !!(disabled || loading);
  const primary = variant === 'primary';
  const fg = disabled
    ? colors.textSecondary
    : primary
      ? colors.onPrimary
      : variant === 'destructive'
        ? colors.error
        : colors.primary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={loading ? (loadingTitle ?? title) : title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: off, busy: !!loading }}
      disabled={off}
      onPress={onPress}
      style={({ pressed }) => [
        {
          minHeight: touch,
          flexDirection: 'row',
          gap: spacing.sm,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
          borderRadius: radius.md,
          borderCurve: 'continuous',
          borderWidth: variant === 'secondary' ? 1 : 0,
          borderColor: colors.primary,
          backgroundColor: primary
            ? disabled
              ? colors.disabled
              : pressed
                ? colors.primaryPressed
                : colors.primary
            : pressed
              ? colors.primarySoft
              : 'transparent',
        },
        style,
      ]}>
      {loading ? <ActivityIndicator color={fg} /> : null}
      <ThemedText variant="strong" style={{ color: fg, textAlign: 'center', flexShrink: 1 }}>
        {loading ? (loadingTitle ?? title) : title}
      </ThemedText>
    </Pressable>
  );
}
