import { SymbolView, type SymbolViewProps } from 'expo-symbols';

const names = {
  scan: { ios: 'qrcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' },
  today: { ios: 'calendar', android: 'today', web: 'today' },
  pending: { ios: 'tray', android: 'inbox', web: 'inbox' },
  more: { ios: 'ellipsis.circle', android: 'more_horiz', web: 'more_horiz' },
  clock: { ios: 'clock', android: 'schedule', web: 'schedule' },
  warning: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  error: { ios: 'exclamationmark.circle', android: 'error', web: 'error' },
  check: { ios: 'checkmark.circle', android: 'check_circle', web: 'check_circle' },
  review: { ios: 'hourglass', android: 'hourglass_top', web: 'hourglass_top' },
  chevron: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  clear: { ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  offline: { ios: 'wifi.slash', android: 'wifi_off', web: 'wifi_off' },
  online: { ios: 'wifi', android: 'wifi', web: 'wifi' },
  keyboard: { ios: 'keyboard', android: 'keyboard', web: 'keyboard' },
  flash: { ios: 'flashlight.on.fill', android: 'flashlight_on', web: 'flashlight_on' },
  undo: { ios: 'arrow.uturn.backward', android: 'undo', web: 'undo' },
  book: { ios: 'book', android: 'menu_book', web: 'menu_book' },
  box: { ios: 'shippingbox', android: 'inventory_2', web: 'inventory_2' },
  rules: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  report: { ios: 'list.number', android: 'summarize', web: 'summarize' },
  help: { ios: 'questionmark.circle', android: 'help', web: 'help' },
  logout: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' },
  enter: { ios: 'arrow.right.circle', android: 'login', web: 'login' },
  share: { ios: 'square.and.arrow.up', android: 'share', web: 'share' },
  person: { ios: 'person', android: 'person', web: 'person' },
  minus: { ios: 'minus.circle', android: 'remove_circle', web: 'remove_circle' },
  plus: { ios: 'plus.circle', android: 'add_circle', web: 'add_circle' },
} as const satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof names;

/** Decorativo: el texto que acompaña al icono siempre lleva el significado. */
export function Icon({ name, color, size = 22 }: { name: IconName; color: string; size?: number }) {
  return (
    <SymbolView
      name={names[name]}
      tintColor={color}
      size={size}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}
