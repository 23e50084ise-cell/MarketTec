# MarketTecnm — Documentación Técnica del Proyecto

  
**Fecha:** Mayo 2026  
**Versión:** 2.2.0

---

## 1. ¿Qué es MarketTecnm?

MarketTecnm es un **marketplace interno** para alumnos y staff del Tecnológico de Centla. Permite a los alumnos publicar, buscar y comprar productos o servicios entre sí dentro de la institución, desde cualquier dispositivo móvil (iOS y Android).

El proyecto fue desarrollado migrando un prototipo previo en **Python/Flet con SQLite** a una aplicación móvil moderna con **React Native + Supabase (PostgreSQL en la nube)**.

---

## 2. Stack Tecnológico

| Tecnología | Uso |
|---|---|
| **React Native + Expo Go** | Framework móvil (iOS y Android) |
| **TypeScript** | Tipado estricto en todo el proyecto |
| **Supabase** | Backend: PostgreSQL, Auth, Storage, Realtime, Edge Functions |
| **Zustand** | Estado global (sesión, carrito, tema, favoritos, banner) |
| **NativeWind v4** | Tailwind CSS para React Native |
| **@expo/vector-icons** | Íconos de la interfaz (Ionicons) |
| **expo-notifications** | Push notifications |
| **expo-image-picker** | Selección de imágenes del dispositivo |
| **expo-linear-gradient** | Gradientes en la UI |
| **React Navigation** | Navegación entre pantallas |

---

## 3. Estructura de Carpetas

```
MarkeTTecnm/
├── App.tsx                        → Punto de entrada; detecta sesión, enruta por rol, InAppBanner Realtime
├── index.ts                       → Registro de la app con Expo
├── package.json                   → Dependencias del proyecto
├── metro.config.js                → Configuración Metro (fix íconos en Windows)
├── tailwind.config.js             → Paleta de colores
├── global.css                     → Directivas NativeWind
│
├── /app
│   ├── LoginScreen.tsx            → Login y registro; detecta rol admin; animación pulse al cargar y checkmark spring al éxito; registro siempre crea rol comprador
│   ├── ChatScreen.tsx             → Chat individual en tiempo real; botón reportar en header
│   ├── PerfilVendedor.tsx         → Perfil público del vendedor; productos activos; rating en header
│   │
│   ├── /comprador                 → Pantallas del rol Comprador
│   │   ├── TabsComprador.tsx      → 6 tabs: Inicio, Buscar, Favoritos, Carrito, Chat, Perfil; botón "Conviértete en Vendedor" en Perfil para compradores puros
│   │   ├── InicioComprador.tsx    → Feed principal de productos
│   │   ├── BuscarComprador.tsx    → Búsqueda + filtros: categoría, precio, stock, orden
│   │   ├── CarritoComprador.tsx   → Carrito, checkout y selector de punto de entrega
│   │   ├── HistorialComprador.tsx → Órdenes realizadas; botón "Dejar reseña" en ítems entregados
│   │   └── FavoritosComprador.tsx → Productos guardados como favoritos
│   │
│   ├── /vendedor                  → Pantallas del rol Vendedor
│   │   ├── TabsVendedor.tsx       → 6 tabs: Inicio, Publicar, Ventas, Reseñas, Chat, Perfil
│   │   ├── InicioVendedor.tsx     → Dashboard: estadísticas + listado de mis productos
│   │   ├── PublicarVendedor.tsx   → Formulario: foto, nombre, precio, categoría, stock, fecha límite entrega
│   │   ├── VentasVendedor.tsx     → Ventas por orden; gráfica barras 7 días; ingresos del mes
│   │   └── ReseñasVendedor.tsx    → Reseñas recibidas; promedio en header; filtros por puntuación
│   │
│   └── /admin                     → Pantallas del rol Administrador
│       ├── TabsAdmin.tsx          → 6 tabs: Panel, Usuarios, Productos, Reportes, Reseñas, Perfil; Perfil con selector de tema en cards visuales (sin selector de rol)
│       ├── HomeAdmin.tsx          → Dashboard: grid 2×2 con Compradores/Vendedores/Productos/Órdenes hoy
│       ├── UsuariosAdmin.tsx      → Gestión de usuarios: cambio de rol + eliminar cuenta + pull-to-refresh
│       ├── ProductosAdmin.tsx     → Moderación: activar/ocultar + eliminación permanente
│       ├── ReportesAdmin.tsx      → Lista de reportes; chips Todos/Pendientes/Revisados
│       └── ReseñasAdmin.tsx       → Lista de calificaciones; filtros puntuación; buscador; eliminar
│
├── /components
│   ├── ProductCard.tsx            → Card premium: imagen, precio, categoría, favorito, carrito, rating, fecha límite
│   ├── ProductoDetalle.tsx        → Modal bottom-sheet con detalle completo; botón reportar
│   ├── ListaChats.tsx             → Lista de conversaciones con badges de no leídos; long press eliminar
│   ├── InAppBanner.tsx            → Banner animado (slide+fade) para notificaciones dentro de la app
│   ├── StarRating.tsx             → Estrellas reutilizables: modo lectura (half-star) e interactivo
│   └── ReporteModal.tsx           → Modal para reportar productos, usuarios o chats
│
├── /store
│   ├── authStore.ts               → Estado de sesión (usuario, rol, perfil)
│   ├── carritoStore.ts            → Estado local del carrito de compras
│   ├── themeStore.ts              → Toggle dark/light; persiste con AsyncStorage
│   ├── bannerStore.ts             → Estado del InAppBanner global
│   └── favoritosStore.ts          → IDs de productos guardados como favoritos
│
├── /hooks
│   └── useTheme.ts                → Retorna tokens de color según el tema activo
│
├── /services
│   ├── supabase.ts                → Cliente Supabase configurado con AsyncStorage
│   ├── authService.ts             → Login, registro, logout, obtenerPerfil, actualizarRol (comprador↔vendedor)
│   ├── productosService.ts        → CRUD de productos + subida de imágenes a Storage
│   ├── ordenesService.ts          → Crear órdenes, historial comprador, ventas vendedor
│   ├── chatService.ts             → Conversaciones, mensajes, Realtime, badges, eliminar conversación
│   ├── adminService.ts            → Stats globales (compradores/vendedores por separado), gestión usuarios, moderación, eliminar cuenta
│   ├── favoritosService.ts        → Toggle favorito, fetch favoritos del comprador
│   ├── calificacionesService.ts   → Crear/leer calificaciones; rating por producto y vendedor
│   └── reportesService.ts         → Crear reportes, listar, marcar revisado, contar pendientes
│
└── /types
    ├── index.ts                   → Tipos: Rol, Usuario, Perfil, Producto, Mensaje, etc.
    └── database.ts                → Tipos generados automáticamente desde Supabase
```

---

## 4. Roles de Usuario

### Comprador
- Ve el feed de todos los productos publicados por vendedores
- Busca productos por nombre y filtra por categoría, precio, stock y orden
- Guarda productos como favoritos (corazón en la card)
- Agrega productos al carrito con cantidad variable
- Completa compras seleccionando un punto de entrega en el campus
- Ve su historial completo de pedidos y deja reseñas en ítems entregados
- Inicia chat con el vendedor directamente desde la card del producto
- Puede reportar productos o conversaciones
- **Puede convertirse en vendedor desde su perfil** (sin re-registrarse) — el cambio es inmediato y la app navega automáticamente al panel vendedor

### Vendedor
- Publica productos con foto (cámara o galería), nombre, precio, categoría, stock y fecha límite de entrega opcional
- Edita o elimina sus productos publicados
- Ve su historial de ventas con gráfica de barras (últimos 7 días) e ingresos del mes
- Ve las reseñas que recibió de sus compradores con promedio y filtros
- Responde mensajes de compradores interesados
- Puede visitar el perfil público de otros vendedores
- Recibe push notifications al recibir un mensaje nuevo

### Administrador
- Ve estadísticas globales en grid 2×2: Compradores, Vendedores, Productos activos, Órdenes del día
- Cambia el rol de cualquier alumno (comprador ↔ vendedor) con confirmación
- Elimina cuentas de usuarios (con notificación push al afectado vía Edge Function) con pull-to-refresh para ver cambios en tiempo real
- Activa u oculta productos del marketplace sin eliminarlos
- Elimina permanentemente cualquier producto del marketplace
- Revisa y gestiona reportes de usuarios (productos, chats)
- Ve y modera todas las calificaciones del marketplace

---

## 5. Base de Datos (Supabase / PostgreSQL)

### Tablas Principales

| Tabla | Descripción |
|---|---|
| `perfiles` | Datos del usuario: nombre, matrícula, rol, token de notificaciones |
| `productos` | Nombre, descripción, precio, categoría, stock, activo, vendedor_id, fecha_limite_entrega |
| `imagenes_producto` | URLs de imágenes por producto (relación 1:N con productos) |
| `ordenes` | Compra confirmada: comprador, punto de entrega, estado, total |
| `items_orden` | Productos individuales dentro de cada orden con cantidad y precio |
| `conversaciones` | Canal de chat entre un comprador y un vendedor |
| `mensajes` | Mensajes individuales con estado leído/no leído |
| `favoritos` | Relación comprador–producto para productos guardados |
| `calificaciones` | Reseña por ítem de orden: puntuación (1-5) y comentario opcional |
| `reportes` | Reportes de usuarios sobre productos, chats u otros usuarios |

### Seguridad (Row Level Security)
Todas las tablas tienen políticas RLS activas:
- Los compradores solo ven sus órdenes, mensajes y favoritos
- Los vendedores solo editan sus propios productos
- El administrador tiene acceso completo vía función `es_admin()` (SECURITY DEFINER)
- Los participantes de un chat pueden eliminar su propia conversación y sus mensajes
- Solo el administrador puede hacer DELETE permanente en `productos` y `calificaciones`
- La eliminación de cuentas se realiza desde una Edge Function con `service_role` para garantizar el borrado en cascada en `auth.users`
- **Política `Perfil propio`** incluye `WITH CHECK (auth.uid() = id AND rol <> 'admin')` — ningún usuario puede auto-asignarse el rol de administrador desde el cliente

### Edge Functions

| Función | Descripción |
|---|---|
| `eliminar-cuenta` | Verifica que el llamador es admin, envía push al usuario afectado y elimina su cuenta de `auth.users` en cascada |

### Storage
- Bucket **`productos`** (público) para imágenes de productos
- Las imágenes se suben directamente desde el dispositivo al publicar o editar
- Formatos soportados: JPEG, PNG, WebP — máximo 5 MB
- El fallo en la subida de imagen no bloquea la publicación del producto

---

## 6. Funcionalidades Implementadas

1. **Autenticación completa** — Login por matrícula, registro, persistencia de sesión con AsyncStorage, logout
2. **Rutas protegidas por rol** — Cada rol ve solo sus pantallas; el sistema enruta automáticamente al iniciar sesión
3. **Tema dark / light** — Toggle en Perfil para cambiar apariencia; persiste entre sesiones
4. **Feed de productos** — Cards con imagen real, precio, categoría, badge de stock, badge de fecha límite y rating
5. **Búsqueda y filtros** — Por nombre en tiempo real; filtros por categoría, rango de precio, stock y orden
6. **Favoritos** — Corazón en la card; tab "Favoritos" en el panel comprador; sincronizado con Supabase
7. **Publicación de productos** — Foto desde cámara o galería, nombre, precio, categoría, stock y fecha límite de entrega con calendar picker personalizado
8. **Edición y eliminación** — Formulario pre-llenado con nueva imagen opcional; eliminación con confirmación
9. **Fecha límite de entrega** — Badge de urgencia en la card: rojo (hoy/mañana), ámbar (≤7 días), gris (>7 días)
10. **Perfil público del vendedor** — Pantalla con todos sus productos activos y rating promedio
11. **Carrito de compras** — Agregar, incrementar, decrementar y eliminar productos; estado persistente en Zustand
12. **Checkout** — Selección de punto de entrega del campus, confirmación y vaciado automático del carrito
13. **Historial de pedidos** — Para el comprador (mis órdenes) y el vendedor (ventas recibidas agrupadas por orden)
14. **Estadísticas del vendedor** — Gráfica de barras de ventas últimos 7 días, ingresos del mes y chips por estado de órdenes
15. **Calificaciones y reseñas** — El comprador califica ítems entregados (1-5 estrellas + comentario); aparece en cards y perfil del vendedor
16. **Mis reseñas (vendedor)** — Tab dedicado con todas las reseñas recibidas, promedio general y filtros por puntuación
17. **Chat en tiempo real** — Mensajería instantánea con Supabase Realtime; burbujas diferenciadas; marcar como leído
18. **Eliminar conversaciones** — Long press en `ListaChats` borra la conversación y todos sus mensajes
19. **Push notifications** — Aviso en dispositivo físico al recibir un mensaje nuevo
20. **Notificaciones in-app (banner)** — Banner animado interno para mensajes, ventas y alertas sin depender del SO
21. **Badges de no leídos** — Contador en el tab Mensajes que se actualiza en tiempo real vía Realtime
22. **Sistema de reportes** — Botón en productos y chats; el admin ve y gestiona todos los reportes con badge de pendientes
23. **Panel de administrador** — Dashboard con stats en grid 2×2 (Compradores/Vendedores/Productos/Órdenes hoy), gestión de usuarios con pull-to-refresh, moderación de productos, reportes y reseñas
24. **Eliminar cuenta (admin)** — Edge Function con `service_role`; envía push al usuario antes de eliminar; borrado en cascada
25. **Animaciones de login** — Botón pulsa mientras verifica credenciales; al éxito aparece checkmark verde con animación spring; mensajes diferenciados para login ("¡Acceso concedido!") y registro ("¡Cuenta creada!")
26. **Upgrade comprador → vendedor** — Botón "Conviértete en Vendedor" en el tab Perfil del comprador; cambia el rol en Supabase y navega automáticamente a la vista de vendedor sin cerrar sesión; todos los registros nuevos inician como comprador
27. **Selector de tema en cards** — Los tres perfiles (comprador, vendedor, admin) muestran cards de vista previa para seleccionar tema Claro/Oscuro en lugar de un Switch; el modo activo tiene borde verde y checkmark
28. **Cards de rol bidireccionales** — En el perfil del comprador: card Comprador (activo) + card Vendedor (toca para upgrade o para volver al modo vendedor si ya lo es); en el perfil del vendedor: card Comprador (toca para explorar en modo comprador) + card Vendedor (activo)
29. **Stock automático** — Trigger `trg_decrementar_stock` en Supabase descuenta `productos.stock` con cada `items_orden` insertado; nunca baja de 0 (GREATEST); sin cambios en el servicio de órdenes
30. **SafeArea edge-to-edge** — Todas las pantallas con FlatList/ScrollView usan `useSafeAreaInsets` y `paddingBottom: insets.bottom + 100` para que el contenido nunca quede oculto detrás de la barra de navegación del teléfono ni del tab bar flotante

---

## 7. Usuarios de Prueba

| Rol | Matrícula / Usuario | Contraseña |
|---|---|---|
| Administrador | `admin` | `Admin123!` |
| Vendedor | `20240001` | `Vendedor123!` |
| Comprador | `20240002` | `Comprador123!` |

---

## 8. Cómo Ejecutar el Proyecto

### Requisitos
- Node.js 18+
- Expo Go instalado en el dispositivo móvil
- Cuenta de Supabase (ya configurada)

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npx expo start --clear

# 3. Escanear el QR con Expo Go en tu dispositivo
```

### Variables de entorno
El archivo `.env` contiene `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`. El acceso real está controlado por las políticas RLS en la base de datos — la anon key es segura para incluir en el cliente.

> **Nota:** El error `expo-notifications: Android Push notifications (remote)...` visible en Expo Go es esperado y no afecta ninguna funcionalidad. Desaparece al generar el APK con `eas build`.

---

*Documentación generada para MarketTecnm — Tecnológico de Centla, 2026*
