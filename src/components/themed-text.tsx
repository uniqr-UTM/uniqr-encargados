import { Text, type TextProps } from 'react-native';

import { type } from '@/theme';

export function ThemedText({ variant = 'body', style, children, ...props }: TextProps & { variant?: keyof typeof type }) {
  const header = variant === 'title' || variant === 'heading';
  // En Android 16 (OPPO CPH2737) el ancho medido queda una fracción corto y la última palabra salta a
  // una línea oculta. El espacio final da la holgura que falta; no se ve.
  const texto = process.env.EXPO_OS === 'android' && typeof children === 'string' ? `${children} ` : children;
  return (
    <Text accessibilityRole={header ? 'header' : undefined} {...props} style={[type[variant], style]}>
      {texto}
    </Text>
  );
}
