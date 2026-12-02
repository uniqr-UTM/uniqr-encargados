import { Tabs } from 'expo-router';

import { Icon, type IconName } from '@/components/icon';
import { useApp } from '@/state/app-state';
import { colors, fonts, spacing, type } from '@/theme';

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Escanear', icon: 'scan' },
  { name: 'hoy', title: 'Hoy', icon: 'today' },
  { name: 'pendientes', title: 'Pendientes', icon: 'pending' },
  { name: 'mas', title: 'Más', icon: 'more' },
];

/** Pestañas JS para que la prueba se vea igual en Android, iOS y navegador. */
export default function TabsLayout() {
  const { reportesArea, adeudosArea, areaInfo } = useApp();
  const pendientes = reportesArea().length;
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 13 },
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.separator, ...(process.env.EXPO_OS === 'web' && { height: 64, paddingBottom: spacing.sm }) },
        headerTitleAlign: 'left',
        headerTitleStyle: type.title,
        headerTitleContainerStyle: { marginHorizontal: spacing.lg },
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
      }}>
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            headerTitle: t.name === 'index' ? (areaInfo?.nombre ?? t.title) : t.title,
            tabBarIcon: ({ color }) => <Icon name={t.icon} color={String(color)} size={26} />,
            tabBarBadge: t.name === 'pendientes' && pendientes ? pendientes : undefined,
            tabBarBadgeStyle: { backgroundColor: colors.primary, fontFamily: fonts.semibold },
            tabBarAccessibilityLabel: t.name === 'pendientes' ? `Pendientes, ${pendientes} reportes y ${adeudosArea().length} adeudos` : t.title,
          }}
        />
      ))}
    </Tabs>
  );
}
