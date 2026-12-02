import type { TextStyle } from 'react-native';

/** Paleta «4. Guinda alto contraste – Para técnicos» de uniqr_paletas_estilo_utm.html. Solo modo claro. */
export const colors = {
  primary: '#4A1110',
  primaryPressed: '#330B0B',
  primarySoft: '#F4E8E7',
  onPrimary: '#FFFFFF',
  background: '#FFFFFF',
  /** Fondo de grupos y tarjetas: se distingue del blanco sin perder contraste. */
  surface: '#F5F2F1',
  pressed: '#EAE3E1',
  text: '#111111',
  textSecondary: '#4B4B4B',
  separator: '#D4D4D4',
  /** Borde de controles: 3:1 o más sobre blanco (WCAG 1.4.11). */
  control: '#767676',
  disabled: '#E4E0DF',
  success: '#15803D',
  successSoft: '#F0FDF4',
  warning: '#7C2D12',
  warningSoft: '#FFF4E8',
  warningAccent: '#F3973D',
  error: '#B91C1C',
  errorSoft: '#FEF2F2',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 12, full: 999 } as const;
/** Área táctil mínima (dp). */
export const touch = 48;
/** Altura de la acción principal, fija al pie de la pantalla. */
export const bigTouch = 56;
export const maxWidth = 560;

/**
 * Fuente incluida en la app para que se vea igual en todos los teléfonos. El peso va en el nombre de
 * la familia, sin fontWeight.
 */
export const fonts = { regular: 'SourceSans3_400Regular', semibold: 'SourceSans3_600SemiBold', bold: 'SourceSans3_700Bold' } as const;

export const type = {
  title: { fontFamily: fonts.bold, fontSize: 26, color: colors.text },
  name: { fontFamily: fonts.bold, fontSize: 24, color: colors.text },
  heading: { fontFamily: fonts.semibold, fontSize: 18, color: colors.text },
  strong: { fontFamily: fonts.semibold, fontSize: 17, color: colors.text },
  body: { fontFamily: fonts.regular, fontSize: 17, color: colors.text },
  small: { fontFamily: fonts.regular, fontSize: 14, color: colors.textSecondary },
  smallStrong: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
} as const satisfies Record<string, TextStyle>;
