# Relatos de Papel — Actividad 1 DWFS

Front-end (SPA) de la librería online **Relatos de Papel**, desarrollado con React 19, Vite y React Router.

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

### Usuarios de prueba

No hay vista de registro: los usuarios ya existen en `src/data/users.js`. Cualquiera de ellos sirve para iniciar sesión, por ejemplo:

| Email                     | Contraseña    |
|---------------------------|---------------|
| `marta.diaz@example.com`  | `Marta_Lee99` |

Los usuarios con id 1 a 4 tienen 6 pedidos cada uno, así que con ellos se ve la lista de los últimos 5 pedidos completa en el Perfil.

## Estructura

```
src/
├── components/   # Componentes reutilizables (Header, Footer, Layout, Carrito, BookCard, OrderList...)
├── context/      # Contextos globales (AuthContext, CarritoContext) -> useContext
├── data/         # Datos mock generados con IA (500 libros, 50 usuarios, 50 pedidos)
├── hooks/        # Custom hooks (useBooks, useLocalStorage, useOrders)
├── routes/       # Definición de rutas (AppRouter)
├── styles/       # CSS global (paleta y tipografías)
├── utils/        # Funciones auxiliares (formatPrice, cálculo del checkout)
└── views/        # Vistas/páginas
```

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

`/home`, `/books/:bookId`, `/checkout` y `/profile` comparten el `Layout` (cabecera y carrito) mediante rutas anidadas con `<Outlet />`. Las rutas protegidas están envueltas en `ProtectedRoute`, que redirige a `/login` si no hay sesión iniciada.

## Hooks

| Hook          | Dónde se usa                                                             |
|---------------|--------------------------------------------------------------------------|
| `useState`    | Home, Login, Checkout, AuthContext, CarritoContext, useBooks, useLocalStorage |
| `useEffect`   | useBooks (carga simulada), Carrito (abrir el `<dialog>`), BookDetail (scroll), AuthContext, useLocalStorage |
| `useContext`  | `useAuth()` y `useCarrito()`, usados en Header, Layout, Login, BookDetail, Carrito, Checkout, Profile... |
| `useRef`      | Carrito (referencia al `<dialog>`), AuthContext, useLocalStorage         |

### Custom hooks

- **`useBooks(searchTerm)`**: simula la llamada al back-end para obtener los libros (con estado de carga) y los filtra por título, sin distinguir mayúsculas ni tildes. Lo usan Landing, Home y BookDetail.
- **`useLocalStorage(key, initialValue)`**: funciona como `useState`, pero guarda el valor en el navegador. Gracias a él, la sesión, el carrito y los pedidos se mantienen al recargar la página.
- **`useOrders()`**: se apoya en `useLocalStorage` para guardar los pedidos. Permite crear un pedido desde el Checkout y obtener los pedidos de un usuario en el Perfil.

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
- [x] Documentación del uso de IA en [UsoDeLaIA.md](UsoDeLaIA.md) (prompts, porcentajes, líneas generadas y tiempo ahorrado)
- [x] Despliegue en Vercel

## Flujo de ramas

- `main`: versión estable / entregable.
- `develop`: integración. Crear ramas `feat/*` desde `develop` y abrir PR hacia `develop`.
