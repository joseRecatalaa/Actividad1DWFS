# Relatos de Papel — Actividad 1 DWFS

Front-end (SPA) de la librería online **Relatos de Papel**, desarrollado con React 19, Vite 8, React Router 7 y CSS Modules.

## Arrancar en local

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

Otros scripts:

```bash
npm run build     # Genera la versión de producción en dist/
npm run preview   # Sirve en local la versión de producción
npm run lint      # Analiza el código con oxlint
```

### Datos de prueba

No hay vista de registro: los usuarios ya existen en `src/data/users.js`. Cualquiera de ellos sirve para iniciar sesión, por ejemplo:

| Email                     | Contraseña    |
|---------------------------|---------------|
| `marta.diaz@example.com`  | `Marta_Lee99` |

Los usuarios con `id` del 1 al 4 tienen 6 pedidos cada uno, de modo que permiten ver completa la lista de los últimos 5 pedidos en el Perfil.

Cupones disponibles en el Checkout (`src/utils/checkout.js`):

| Código         | Efecto                               |
|----------------|--------------------------------------|
| `LECTOR5`      | 5 % de descuento                     |
| `RELATOS10`    | 10 % de descuento                    |
| `BIENVENIDA15` | 15 % de descuento                    |
| `ENVIOGRATIS`  | Envío gratuito                       |

El envío estándar (`3,95 €`) también pasa a ser gratuito en pedidos de `35 €` o más, y los pedidos compuestos solo por libros digitales no tienen gastos de envío.

## Estructura

```
src/
├── components/   # Componentes reutilizables (App, Layout, ProtectedRoute, Header, Footer, BookList, BookCard, SearchBar, Stars, Carrito, CarritoItem, OrderList)
├── context/      # Contextos globales (AuthContext, CarritoContext) -> useContext
├── data/         # Datos mock generados con IA (500 libros, 50 usuarios, 50 pedidos)
├── hooks/        # Custom hooks (useBooks, useLocalStorage, useOrders)
├── routes/       # Definición de rutas (AppRouter)
├── styles/       # CSS global (paleta, tipografías y ancho de contenido)
├── utils/        # Funciones auxiliares (formatPrice, cálculo del checkout)
└── views/        # Vistas/páginas (Landing, Login, Home, BookDetail, Checkout, Profile, NotFound)
```

## Componentes

La aplicación cuenta con **20 componentes funcionales** (más los proveedores `AuthProvider` y `CarritoProvider`):

- **Base y enrutado**: `App`, `AppRouter`, `Layout`, `ProtectedRoute`.
- **Interfaz reutilizable**: `Header`, `Footer`, `BookList`, `BookCard`, `SearchBar`, `Stars`, `Carrito`, `CarritoItem`, `OrderList`.
- **Vistas**: `Landing`, `Login`, `Home`, `BookDetail`, `Checkout`, `Profile`, `NotFound`.

## Rutas

| Ruta              | Vista       | Protegida |
|-------------------|-------------|-----------|
| `/`               | Landing     | No        |
| `/login`          | Login       | No        |
| `/home`           | Home        | No        |
| `/books/:bookId`  | BookDetail  | No        |
| `/checkout`       | Checkout    | Sí        |
| `/profile`        | Profile     | Sí        |
| `*`               | NotFound    | No        |

`/login`, `/home`, `/books/:bookId`, `/checkout`, `/profile` y `*` (`NotFound`) comparten el `Layout` (cabecera, y carrito en catálogo y detalle de libro) mediante rutas anidadas con `<Outlet />`. Las rutas protegidas están envueltas en `ProtectedRoute`, que redirige a `/login` guardando la ruta de origen si no hay sesión iniciada.

## Hooks

| Hook          | Dónde se usa                                                             |
|---------------|--------------------------------------------------------------------------|
| `useState`    | Home, Login, Checkout, AuthContext, CarritoContext, useBooks, useLocalStorage |
| `useEffect`   | Layout (scroll arriba y cierre del carrito), Login (limpiar error al salir), Carrito (abrir y cerrar el `<dialog>`), AuthContext (limpieza de temporizador), useBooks (carga simulada), useLocalStorage (sincronización con `localStorage`) |
| `useContext`  | `useAuth()` y `useCarrito()`, usados en Header, Layout, ProtectedRoute, Login, BookDetail, Carrito, CarritoItem, Checkout, Profile |
| `useRef`      | Carrito (referencia al `<dialog>`), AuthContext (temporizador de logout), useLocalStorage (último valor para escritura síncrona) |
| `useCallback` | AuthContext (`clearError`), CarritoContext (`openCarrito`, `closeCarrito`), useLocalStorage (`setStoredValue`) |

Además se utilizan los hooks de React Router (`useNavigate`, `useLocation` y `useParams`) y `startTransition` en `AuthContext` y `Checkout` para agrupar actualizaciones de estado con la navegación y evitar parpadeos o redirecciones intermedias.

### Custom hooks

- **`useBooks(searchTerm)`**: simula la llamada al back-end para obtener los libros (con estado de carga) y los filtra por título, sin distinguir mayúsculas ni tildes. Lo usan `Landing`, `Home` y `BookDetail`.
- **`useLocalStorage(key, initialValue)`**: funciona como `useState`, pero persiste el valor en `localStorage`. Gracias a él, la sesión, el carrito y los pedidos se mantienen al recargar la página.
- **`useOrders()`**: se apoya en `useLocalStorage` para gestionar los pedidos. Permite crear un pedido desde el `Checkout` y obtener los pedidos de un usuario ordenados por fecha en `Profile`.

## Estilos y despliegue

- **Estilos**: paleta azul noche y acento cuero con tipografía *Playfair Display* centralizada mediante variables CSS en `src/styles/index.css` y encapsulada en un `.module.css` por componente y vista. Destacan la rejilla responsive del catálogo (`grid` con `auto-fill`, paginada de 18 en 18 libros) y el carrito lateral sobre `<dialog>` con cierre mediante `closedby="any"` (y fallback al hacer clic en el fondo), transición de entrada y salida en CSS (`@starting-style`, `transition-behavior: allow-discrete`, `overlay`) y soporte para `prefers-reduced-motion`.
- **Despliegue en Vercel**: incluye `vercel.json` con rewrite de todas las rutas hacia `/index.html` para que la recarga directa en cualquier ruta de la SPA funcione sin devolver 404.

## Requisitos de la actividad (checklist)

- [x] Mínimo 10 componentes funcionales con JSX
- [x] useState, useEffect y useContext
- [x] Custom hook usado en algún componente
- [x] Mínimo 4 rutas con React Router
- [x] Landing
- [x] Login (sin registro) → redirige a perfil
- [x] Home con buscador (filtra por título) → click lleva al libro
- [x] Vista de libro con "Añadir al carrito" (solo aquí)
- [x] Carrito visible en Home y Libro (eliminar / checkout)
- [x] Checkout protegido: `window.alert` → vaciar carrito → redirigir a Home
- [x] Perfil protegido: datos + últimos 5 pedidos
- [x] Datos mock y estilos CSS generados con IA
- [x] Documentación del uso de IA en [DetallesUsoIA.md](DetallesUsoIA.md) (prompts, porcentajes, líneas generadas y tiempo ahorrado)
- [x] Despliegue en Vercel

## Flujo de ramas

- `main`: versión estable / entregable.
- `develop`: integración. Crear ramas `feat/*` desde `develop` y abrir PR hacia `develop`.
Tras la revisión de todos los integrantes del grupo se hace merge a `main`.
