import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { useTheme } from '../../hooks/useTheme';
import { contarPendientes } from '../../services/reportesService';
import HomeAdmin from './HomeAdmin';
import UsuariosAdmin from './UsuariosAdmin';
import ProductosAdmin from './ProductosAdmin';
import ReportesAdmin from './ReportesAdmin';
import ReseñasAdmin from './ReseñasAdmin';

const Tab = createBottomTabNavigator();

type TabConfig = {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconActive: keyof typeof Ionicons.glyphMap;
};

const TABS: TabConfig[] = [
  { name: 'Panel',     label: 'Panel',     icon: 'grid-outline',    iconActive: 'grid' },
  { name: 'Usuarios',  label: 'Usuarios',  icon: 'people-outline',  iconActive: 'people' },
  { name: 'Productos', label: 'Productos', icon: 'cube-outline',    iconActive: 'cube' },
  { name: 'Reportes',  label: 'Reportes',  icon: 'flag-outline',    iconActive: 'flag' },
  { name: 'Reseñas',   label: 'Reseñas',   icon: 'star-outline',    iconActive: 'star' },
  { name: 'Perfil',    label: 'Perfil',    icon: 'person-outline',  iconActive: 'person' },
];

function PerfilAdmin() {
  const { usuario, cerrarSesion } = useAuthStore();
  const t = useTheme();
  const isDark = useThemeStore((s) => s.isDark);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: t.bg }}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header: solo avatar */}
      <View style={{ backgroundColor: '#059669', paddingTop: insets.top + 16, paddingBottom: 20, alignItems: 'center' }}>
        <View style={{
          width: 76, height: 76, borderRadius: 38,
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderWidth: 2.5, borderColor: 'rgba(255,255,255,0.45)',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Ionicons name="shield-checkmark" size={32} color="#fff" />
        </View>
      </View>

      {/* Secciones */}
      <View style={{ paddingHorizontal: 20, paddingTop: 16, gap: 12 }}>

        {/* Info */}
        <View style={{ backgroundColor: t.surface, borderRadius: 20, borderWidth: 1, borderColor: t.border, overflow: 'hidden' }}>
          <LinearGradient colors={['#10B981', '#059669', 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ height: 2 }} />
          <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4 }}>
            {([
              { icon: 'school-outline' as const, label: 'Institución', value: 'Tecnológico de Centla' },
              { icon: 'location-outline' as const, label: 'Sede', value: 'Frontera, Tabasco' },
            ]).map((row, i, arr) => (
              <View key={row.label} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 13, borderBottomWidth: i < arr.length - 1 ? 1 : 0, borderBottomColor: t.border, gap: 12 }}>
                <Ionicons name={row.icon} size={16} color={t.textMuted} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: t.textMuted, fontSize: 11 }}>{row.label}</Text>
                  <Text style={{ color: t.textSecondary, fontSize: 13, marginTop: 1 }}>{row.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Apariencia */}
        <View style={{ backgroundColor: t.surface, borderRadius: 20, borderWidth: 1, borderColor: t.border, overflow: 'hidden' }}>
          <LinearGradient colors={['#10B981', '#059669', 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ height: 2 }} />
          <View style={{ padding: 16 }}>
            <Text style={{ color: t.textMuted, fontSize: 11, fontWeight: '600', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>Apariencia</Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {([
                { label: 'Claro', iconName: 'sunny' as const, esActivo: !isDark, bg: '#FFFFFF', cardBg: '#F3F4F6', barBg: '#E5E7EB' },
                { label: 'Oscuro', iconName: 'moon' as const, esActivo: isDark, bg: '#0A0A0A', cardBg: '#1E1E1E', barBg: '#2A2A2A' },
              ]).map((opt) => (
                <TouchableOpacity
                  key={opt.label}
                  onPress={() => { if (!opt.esActivo) toggleTheme(); }}
                  activeOpacity={0.8}
                  style={{ flex: 1, borderRadius: 16, borderWidth: 2, borderColor: opt.esActivo ? '#10B981' : t.border, overflow: 'hidden' }}
                >
                  <View style={{ backgroundColor: opt.bg, height: 72, padding: 10 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 7 }}>
                      <View style={{ width: 22, height: 4, backgroundColor: '#10B981', borderRadius: 2 }} />
                      <View style={{ flex: 1, height: 3, backgroundColor: opt.cardBg, borderRadius: 2 }} />
                    </View>
                    <View style={{ backgroundColor: opt.cardBg, borderRadius: 6, padding: 5, flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                      <View style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: opt.barBg }} />
                      <View style={{ flex: 1 }}>
                        <View style={{ height: 3, backgroundColor: opt.barBg, borderRadius: 2, marginBottom: 3, width: '75%' }} />
                        <View style={{ height: 3, backgroundColor: opt.barBg, borderRadius: 2, width: '55%' }} />
                      </View>
                    </View>
                  </View>
                  <View style={{ backgroundColor: opt.esActivo ? 'rgba(16,185,129,0.08)' : t.surface2, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 9, gap: 6 }}>
                    <Ionicons name={opt.iconName} size={14} color={opt.esActivo ? '#10B981' : t.textMuted} />
                    <Text style={{ flex: 1, color: opt.esActivo ? '#10B981' : t.textMuted, fontSize: 13, fontWeight: opt.esActivo ? '700' : '500' }}>{opt.label}</Text>
                    {opt.esActivo && <Ionicons name="checkmark-circle" size={16} color="#10B981" />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Cerrar sesión */}
        <TouchableOpacity
          onPress={cerrarSesion}
          activeOpacity={0.8}
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#FF4D6D', borderRadius: 14, paddingVertical: 13 }}
        >
          <Ionicons name="log-out-outline" size={18} color="#fff" />
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>Cerrar sesión</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

export default function TabsAdmin() {
  const isDark = useThemeStore((s) => s.isDark);
  const insets = useSafeAreaInsets();
  const [reportesPendientes, setReportesPendientes] = useState(0);

  useEffect(() => {
    contarPendientes().then(setReportesPendientes);
    const intervalo = setInterval(() => contarPendientes().then(setReportesPendientes), 30000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <View style={{ flex: 1 }}>
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: insets.bottom + 12,
          left: 44,
          right: 44,
          borderRadius: 28,
          height: 72,
          backgroundColor: isDark ? 'rgba(20,20,20,0.94)' : 'rgba(5,150,105,0.92)',
          borderWidth: 1,
          borderTopWidth: 1,
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.20)',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: isDark ? 0.5 : 0.25,
          shadowRadius: 20,
          elevation: 20,
        },
        tabBarItemStyle: { paddingTop: 8, paddingBottom: 4 },
        tabBarActiveTintColor: isDark ? '#10B981' : '#FFFFFF',
        tabBarInactiveTintColor: isDark ? '#666' : 'rgba(255,255,255,0.75)',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: 2 },
        tabBarIcon: ({ focused, color }) => {
          const tab = TABS.find((t) => t.name === route.name)!;
          const mostrarBadge = tab.name === 'Reportes' && reportesPendientes > 0;
          return (
            <View style={{
              width: 46,
              height: 30,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 12,
              backgroundColor: focused
                ? (isDark ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.18)')
                : 'transparent',
            }}>
              <Ionicons name={focused ? tab.iconActive : tab.icon} size={22} color={color} />
              {mostrarBadge && (
                <View style={{
                  position: 'absolute', top: 0, right: 2,
                  minWidth: 16, height: 16, borderRadius: 8,
                  backgroundColor: '#FF4D6D',
                  alignItems: 'center', justifyContent: 'center',
                  paddingHorizontal: 3,
                }}>
                  <Text style={{ color: '#fff', fontSize: 9, fontWeight: '700' }}>
                    {reportesPendientes > 99 ? '99+' : reportesPendientes}
                  </Text>
                </View>
              )}
            </View>
          );
        },
      })}
    >
      {TABS.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name} options={{ tabBarLabel: tab.label }}>
          {() =>
            tab.name === 'Panel'     ? <HomeAdmin /> :
            tab.name === 'Usuarios'  ? <UsuariosAdmin /> :
            tab.name === 'Productos' ? <ProductosAdmin /> :
            tab.name === 'Reportes'  ? <ReportesAdmin /> :
            tab.name === 'Reseñas'   ? <ReseñasAdmin /> :
            <PerfilAdmin />
          }
        </Tab.Screen>
      ))}
    </Tab.Navigator>
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: insets.bottom + 12,
        backgroundColor: isDark ? '#0A0A0A' : '#FFFFFF',
      }}
    />
    </View>
  );
}
