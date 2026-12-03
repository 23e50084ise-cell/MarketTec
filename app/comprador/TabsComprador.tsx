import { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, TextInput, ActivityIndicator, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { fetchTotalNoLeidos, suscribirseANoLeidosGlobal } from '../../services/chatService';
import { useThemeStore } from '../../store/themeStore';
import { useTheme } from '../../hooks/useTheme';
import { actualizarPerfil, actualizarRol } from '../../services/authService';
import { useFavoritosStore } from '../../store/favoritosStore';
import InicioComprador from './InicioComprador';
import BuscarComprador from './BuscarComprador';
import CarritoComprador from './CarritoComprador';
import FavoritosComprador from './FavoritosComprador';
import ListaChats from '../../components/ListaChats';

const Tab = createBottomTabNavigator();

type TabConfig = {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconActive: keyof typeof Ionicons.glyphMap;
  subtitulo: string;
  paso: string;
  color: string;
};

const TABS: TabConfig[] = [
  { name: 'Inicio', label: 'Inicio', icon: 'home-outline', iconActive: 'home', subtitulo: 'Descubre productos frescos del campus', paso: 'Paso 5', color: '#10B981' },
  { name: 'Buscar', label: 'Buscar', icon: 'search-outline', iconActive: 'search', subtitulo: 'Busca y filtra lo que quieres', paso: 'Paso 5', color: '#059669' },
  { name: 'Favoritos', label: 'Guardados', icon: 'heart-outline', iconActive: 'heart', subtitulo: 'Tus productos guardados', paso: 'Paso 9', color: '#FF4D6D' },
  { name: 'Carrito', label: 'Carrito', icon: 'cart-outline', iconActive: 'cart', subtitulo: 'Revisa tu carrito antes de pagar', paso: 'Paso 6', color: '#10B981' },
  { name: 'Mensajes', label: 'Chat', icon: 'chatbubbles-outline', iconActive: 'chatbubbles', subtitulo: 'Habla con los vendedores', paso: 'Paso 7', color: '#059669' },
  { name: 'Perfil', label: 'Perfil', icon: 'person-outline', iconActive: 'person', subtitulo: 'Tus datos y ajustes', paso: 'Paso 5', color: '#10B981' },
];

function PlaceholderScreen() {
  const { usuario, cerrarSesion, toggleModoVendedor, setUsuario } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const t = useTheme();
  const esVendedorEnModoComprador = usuario?.rol === 'vendedor';
  const esCompradorPuro = usuario?.rol === 'comprador';

  const insets = useSafeAreaInsets();
  const [editVisible, setEditVisible] = useState(false);
  const [nombreEdit, setNombreEdit] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [errorEdit, setErrorEdit] = useState<string | null>(null);
  const [convirtiendose, setConvirtiendose] = useState(false);

  const handleConvertirseVendedor = () => {
    Alert.alert(
      'Convertirte en Vendedor',
      'Tu cuenta cambiará a modo Vendedor. Podrás publicar productos y gestionar tus ventas. ¿Deseas continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sí, quiero vender',
          style: 'default',
          onPress: async () => {
            if (!usuario) return;
            setConvirtiendose(true);
            try {
              await actualizarRol(usuario.id, 'vendedor');
              setUsuario({ ...usuario, rol: 'vendedor' });
            } catch {
              Alert.alert('Error', 'No se pudo actualizar tu cuenta. Intenta de nuevo.');
              setConvirtiendose(false);
            }
          },
        },
      ]
    );
  };

  const abrirEditar = () => {
    setNombreEdit(usuario?.nombre ?? '');
    setErrorEdit(null);
    setEditVisible(true);
  };

  const guardarPerfil = async () => {
    if (!nombreEdit.trim()) { setErrorEdit('El nombre no puede estar vacío'); return; }
    if (!usuario) return;
    setGuardando(true);
    setErrorEdit(null);
    try {
      await actualizarPerfil(usuario.id, nombreEdit.trim());
      setUsuario({ ...usuario, nombre: nombreEdit.trim() });
      setEditVisible(false);
    } catch {
      setErrorEdit('No se pudo guardar. Intenta de nuevo.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: t.bg }}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Modal editar perfil */}
      <Modal visible={editVisible} transparent animationType="fade" onRequestClose={() => setEditVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <TouchableOpacity
            style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', paddingHorizontal: 24 }}
            activeOpacity={1}
            onPress={() => setEditVisible(false)}
          >
            <TouchableOpacity activeOpacity={1} onPress={() => {}}>
              <View style={{ backgroundColor: t.surface, borderRadius: 24, borderWidth: 1, borderColor: t.border, overflow: 'hidden' }}>
                <LinearGradient colors={['#10B981', '#059669', 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ height: 2 }} />
                <View style={{ padding: 24 }}>
                  <Text style={{ color: t.text, fontSize: 18, fontWeight: '800', marginBottom: 4 }}>Editar perfil</Text>
                  <Text style={{ color: t.textMuted, fontSize: 12, marginBottom: 20 }}>Solo puedes cambiar tu nombre</Text>

                  <Text style={{ color: t.textMuted, fontSize: 11, fontWeight: '600', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>Nombre completo</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: t.surface2, borderRadius: 14, borderWidth: 1, borderColor: t.border, paddingHorizontal: 14, marginBottom: 16 }}>
                    <Ionicons name="person-outline" size={16} color={t.textMuted} style={{ marginRight: 10 }} />
                    <TextInput
                      value={nombreEdit}
                      onChangeText={setNombreEdit}
                      placeholder="Tu nombre completo"
                      placeholderTextColor={t.textMuted}
                      autoCapitalize="words"
                      style={{ flex: 1, color: t.text, fontSize: 15, paddingVertical: 13 }}
                    />
                  </View>

                  {errorEdit && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,77,109,0.1)', borderRadius: 10, padding: 10, marginBottom: 12 }}>
                      <Ionicons name="alert-circle-outline" size={14} color="#FF4D6D" />
                      <Text style={{ color: '#FF4D6D', fontSize: 12, flex: 1 }}>{errorEdit}</Text>
                    </View>
                  )}

                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity onPress={() => setEditVisible(false)} style={{ flex: 1, paddingVertical: 13, borderRadius: 14, borderWidth: 1, borderColor: t.border, alignItems: 'center' }}>
                      <Text style={{ color: t.textSecondary, fontWeight: '600' }}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={guardarPerfil} disabled={guardando} style={{ flex: 1, borderRadius: 14, overflow: 'hidden' }}>
                      <LinearGradient colors={guardando ? ['#064E3B', '#064E3B'] : ['#10B981', '#059669']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ paddingVertical: 13, alignItems: 'center' }}>
                        {guardando ? <ActivityIndicator size="small" color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '700' }}>Guardar</Text>}
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </Modal>

      {/* Header: avatar + botón editar */}
      <View style={{ backgroundColor: '#059669', paddingTop: 60, paddingBottom: 20, alignItems: 'center' }}>
        <View style={{
          width: 76, height: 76, borderRadius: 38,
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderWidth: 2.5, borderColor: 'rgba(255,255,255,0.45)',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Text style={{ color: '#fff', fontSize: 32, fontWeight: '800' }}>
            {usuario?.nombre?.charAt(0).toUpperCase() ?? 'U'}
          </Text>
        </View>
        <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700', marginTop: 10 }}>{usuario?.nombre}</Text>
        <Text style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, marginTop: 2 }}>{usuario?.matricula?.toUpperCase()}</Text>
        <TouchableOpacity onPress={abrirEditar} activeOpacity={0.8} style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 }}>
          <Ionicons name="pencil-outline" size={13} color="#fff" />
          <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>Editar perfil</Text>
        </TouchableOpacity>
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

        {/* Mi rol */}
        <View style={{ backgroundColor: t.surface, borderRadius: 20, borderWidth: 1, borderColor: t.border, overflow: 'hidden' }}>
          <LinearGradient colors={['#10B981', '#059669', 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ height: 2 }} />
          <View style={{ padding: 16 }}>
            <Text style={{ color: t.textMuted, fontSize: 11, fontWeight: '600', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>Modo actual</Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {/* Comprador — activo */}
              <View style={{ flex: 1, borderRadius: 16, borderWidth: 2, borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.06)', padding: 14, alignItems: 'center' }}>
                <View style={{ position: 'absolute', top: 8, right: 8 }}>
                  <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                </View>
                <LinearGradient colors={['#10B981', '#059669']} style={{ width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                  <Ionicons name="bag-handle" size={20} color="#fff" />
                </LinearGradient>
                <Text style={{ color: '#10B981', fontSize: 13, fontWeight: '700', marginBottom: 2 }}>Comprador</Text>
                <Text style={{ color: t.textMuted, fontSize: 11, textAlign: 'center' }}>
                  {esVendedorEnModoComprador ? 'Vista comprador' : 'Compra productos'}
                </Text>
              </View>
              {/* Vendedor — inactivo */}
              <TouchableOpacity
                onPress={() => esCompradorPuro ? handleConvertirseVendedor() : toggleModoVendedor()}
                disabled={convirtiendose}
                activeOpacity={0.8}
                style={{ flex: 1, borderRadius: 16, borderWidth: 2, borderColor: t.border, backgroundColor: t.surface2, padding: 14, alignItems: 'center' }}
              >
                <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: isDark ? '#252525' : '#E5E7EB', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                  {convirtiendose
                    ? <ActivityIndicator size="small" color="#10B981" />
                    : <Ionicons name="storefront-outline" size={20} color={t.textMuted} />
                  }
                </View>
                <Text style={{ color: t.text, fontSize: 13, fontWeight: '700', marginBottom: 2 }}>Vendedor</Text>
                <Text style={{ color: t.textMuted, fontSize: 11, textAlign: 'center' }}>
                  {esCompradorPuro ? 'Publica productos' : 'Cambia a vendedor'}
                </Text>
              </TouchableOpacity>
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

export default function TabsComprador() {
  const { usuario } = useAuthStore();
  const isDark = useThemeStore((s) => s.isDark);
  const insets = useSafeAreaInsets();
  const [noLeidos, setNoLeidos] = useState(0);
  const { favoritos } = useFavoritosStore();
  const totalFavoritos = favoritos.size;

  const actualizarBadge = useCallback(async () => {
    if (!usuario) return;
    try {
      const total = await fetchTotalNoLeidos(usuario.id);
      setNoLeidos(total);
    } catch { /* silencioso */ }
  }, [usuario]);

  useEffect(() => {
    actualizarBadge();
    if (!usuario) return;
    const canal = suscribirseANoLeidosGlobal(usuario.id, actualizarBadge);
    return () => { canal.unsubscribe(); };
  }, [usuario, actualizarBadge]);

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
            </View>
          );
        },
      })}
    >
      {TABS.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          options={{
            tabBarLabel: tab.label,
            tabBarBadge:
              tab.name === 'Mensajes' && noLeidos > 0 ? noLeidos :
              tab.name === 'Favoritos' && totalFavoritos > 0 ? totalFavoritos :
              undefined,
            tabBarBadgeStyle: {
              backgroundColor: tab.name === 'Favoritos' ? '#FF4D6D' : (isDark ? '#10B981' : '#FFFFFF'),
              color: tab.name === 'Favoritos' ? '#FFFFFF' : (isDark ? '#0A0A0A' : '#059669'),
              fontSize: 10, minWidth: 18, height: 18,
            },
          }}
        >
          {() =>
            tab.name === 'Inicio'      ? <InicioComprador /> :
            tab.name === 'Buscar'      ? <BuscarComprador /> :
            tab.name === 'Favoritos'   ? <FavoritosComprador /> :
            tab.name === 'Carrito'     ? <CarritoComprador /> :
            tab.name === 'Mensajes'    ? <ListaChats /> :
            <PlaceholderScreen />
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
