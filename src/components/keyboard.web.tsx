import type { ReactNode } from 'react';
import { ScrollView, type ScrollViewProps } from 'react-native';

/** En el navegador, el propio navegador lleva el campo enfocado a la vista. */
export function FormScrollView({ bottomOffset, ...props }: ScrollViewProps & { bottomOffset?: number }) {
  return <ScrollView {...props} />;
}

type ProviderProps = { children: ReactNode; statusBarTranslucent?: boolean; navigationBarTranslucent?: boolean; preserveEdgeToEdge?: boolean };

export function KeyboardProvider({ children }: ProviderProps) {
  return children;
}
