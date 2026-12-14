# Relatos de Papel — Actividad 1 DWFS

Front-end (SPA) de la librería online **Relatos de Papel**, desarrollado con React + Vite y React Router.

## Arrancar en local

```bash
npm install
npm run dev
```

## Estructura

```
src/
├── components/   # Componentes reutilizables (Header, Footer, Layout, Carrito, BookCard...)
├── context/      # Contextos globales (AuthContext, CarritoContext) -> useContext
├── data/         # Datos mock (libros, usuarios, pedidos) generados con IA
├── hooks/        # Custom hooks (useBooks)
├── routes/       # Definición de rutas (AppRouter)
├── styles/       # CSS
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

## Requisitos de la actividad (checklist)

- [ ] Mínimo 10 componentes funcionales con JSX
- [ ] useState, useEffect y useContext
- [ ] Custom hook usado en algún componente
- [ ] Mínimo 4 rutas con React Router
- [ ] Landing
- [ x ] Login (sin registro) → redirige a perfil
- [ ] Home con buscador (filtra por título) → click lleva al libro
- [ ] Vista de libro con "Añadir al carrito" (solo aquí)
- [ ] Carrito visible en Home y Libro (eliminar / checkout)
- [ ] Checkout protegido: `window.alert` → vaciar carrito → redirigir a Home
- [ ] Perfil protegido: datos + últimos 5 pedidos
- [ ] Datos mock y estilos CSS generados con IA (documentar prompts)
- [ x ] Despliegue en Vercel

## Flujo de ramas

- `main`: versión estable / entregable.
- `develop`: integración. Crear ramas `feature/*` desde `develop` y abrir PR hacia `develop`.
