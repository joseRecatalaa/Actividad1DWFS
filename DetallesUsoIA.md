# Uso de la IA en Relatos de Papel

Este documento recoge cómo hemos usado la inteligencia artificial en el desarrollo del front-end de **Relatos de Papel** (Actividad 1 de Desarrollo Web: Full Stack), tal y como pide el enunciado.

## Herramientas utilizadas

|                 |                                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Asistentes      | **Claude Code** (extensión de VS Code) y **Google Antigravity** (extensión de VS Code para retoques finales de interfaz y documentación)                                                                   |
| Modelos         | **Claude Opus 5.5** (esfuerzo medio, prompts 1–6) y **Gemini 4 Neon** (esfuerzo alto, prompt 7 y actualización documental)                                                            |
| Modo de trabajo | Agentes con acceso al repositorio: leen el código, proponen y aplican cambios, ejecutan `npm run build` y `npm run lint` y prueban la aplicación en el navegador (**Claude in Chrome** y **Playwright**) |

Todos los cambios que propuso la IA se revisaron antes de incorporarlos.

## Resumen de resultados

| Indicador                              | Valor aproximado                 |
| -------------------------------------- | -------------------------------- |
| Respuestas correctas                   | **≈ 80 %**                       |
| Respuestas parcialmente correctas      | **≈ 15 %**                       |
| **Correctas o parcialmente correctas** | **≈ 95 %**                       |
| Respuestas incorrectas                 | **≈ 5 %**                        |
| Líneas de código generadas con IA      | **≈ 14.000** (detalle abajo)     |
| Tiempo ahorrado estimado               | **≈ 46,5 horas** (detalle abajo) |

### Cómo hemos medido las respuestas

- **Correcta**: el resultado se pudo usar tal cual y pasó el build, el lint y la prueba en el navegador.
- **Parcialmente correcta**: el resultado era válido, pero hubo que corregir, simplificar o completar algo. Por ejemplo, en la revisión del enrutado la IA hizo una primera prueba de "Atrás / Adelante" con recargas completas de página que no reproducían el caso real, y en la animación de cierre del carrito propuso inicialmente un fallback en JavaScript para Firefox/Safari que añadía complejidad innecesaria y pedimos simplificar a CSS puro.
- **Incorrecta**: la propuesta no servía y hubo que descartarla. Por ejemplo, en el README generó primero una fila de usuario de prueba con un email inventado (`usuario5@example.com`) en lugar de uno real del fichero `users.js`. Se sustituyó por un usuario que existe.

### Líneas de código generadas con IA

| Parte                                                           | Líneas aprox. |
| --------------------------------------------------------------- | ------------- |
| Datos mock (`src/data/`: 500 libros, 50 usuarios, 50 pedidos)   | ≈ 11.900      |
| Estilos (`index.css` y los módulos CSS de componentes y vistas) | ≈ 1.500       |
| JavaScript/JSX (componentes, hooks, contextos y correcciones)   | ≈ 150         |
| Documentación (`README.md` y este documento)                    | ≈ 450         |
| **Total**                                                       | **≈ 14.000**  |

### Tiempo ahorrado

| Tarea                                                              | Sin IA       | Con IA      | Ahorro       |
| ------------------------------------------------------------------ | ------------ | ----------- | ------------ |
| Crear y verificar 600 registros de datos coherentes entre sí       | ≈ 16 h       | ≈ 1 h       | ≈ 15 h       |
| Escribir los estilos de la aplicación y unificarlos en módulos CSS | ≈ 14 h       | ≈ 2 h       | ≈ 12 h       |
| Revisar el enrutado y encontrar y corregir sus fallos              | ≈ 6 h        | ≈ 1 h       | ≈ 5 h        |
| Revisar el proyecto contra los criterios de evaluación             | ≈ 4 h        | ≈ 0,5 h     | ≈ 3,5 h      |
| Probar a fondo la aplicación en el navegador                       | ≈ 6 h        | ≈ 1 h       | ≈ 5 h        |
| Animación de cierre del carrito y ajustes finales de interfaz      | ≈ 2 h        | ≈ 0,5 h     | ≈ 1,5 h      |
| Documentación (`README.md` y uso de la IA)                         | ≈ 5 h        | ≈ 0,5 h     | ≈ 4,5 h      |
| **Total**                                                          | **≈ 53 h**   | **≈ 6,5 h** | **≈ 46,5 h** |

---

## Prompts y resultados

### Prompt 1: generación de los datos mock

```
Contexto: SPA "Relatos de Papel" (librería online) con React 19, Vite y React Router 7.
No hay back-end: todos los datos se simulan con ficheros JS en src/data/.

Estructura del proyecto:
- src/components/<Componente>/<Componente>.jsx: cada componente en su carpeta.
  Ya tenemos Header, Footer, BookList, BookCard, SearchBar, Carrito y CarritoItem.
  BookList pinta la rejilla de BookCard, SearchBar filtra por título y Carrito es
  el panel desplegable que lista un CarritoItem por libro.
- src/views/<Vista>/: Landing, Login, Home y BookDetail (vendrán Checkout y Profile).
- src/context/ (AuthContext, CarritoContext), src/hooks/ (useBooks) y src/utils/.

Tarea: genera los datos mock que usarán estos componentes:
- src/data/books.js: 500 libros ficticios (id 1-500) repartidos en 10 géneros
  (exporta también el array generos). Campos: id, isbn, titulo, autor, genero,
  formato ("Físico" o "Digital"), precio, stock (null en digitales; algunos
  físicos agotados con stock 0 y otros con stock bajo), paginas, anio, idioma,
  valoracion (3-5), resenas, sinopsis y portada (URL de picsum.photos).
- src/data/users.js: 50 usuarios en España con id, email, password, nombre,
  apellidos, telefono, direccion { calle, ciudad, cp, pais } y fechaAlta.
  Los 4 primeros serán nuestras cuentas de prueba.
- src/data/orders.js: 50 pedidos ordenados por fecha. Cada uno con id, fecha,
  user, books (id, titulo, autor, formato, precio, cantidad), cuponDescuento,
  datosEntrega, metodoEnvio y total. Usa los cupones y métodos de envío de
  src/utils/checkout.js. Los 4 usuarios principales deben tener al menos 6
  pedidos para que el perfil muestre los últimos cinco.

Los datos tienen que ser coherentes: los pedidos solo con libros con stock,
títulos y precios iguales a los del catálogo, ningún pedido anterior al alta del
usuario y totales bien calculados. Pon al principio de cada fichero un comentario
con el resumen de su contenido.
```

**Resultado** (rama `feat/mocks-data`, merge `f8014a1`):

- Generó los tres ficheros con unas 11.900 líneas en total: **500 libros** (357 físicos y 143 digitales, 19 de ellos agotados y 22 con stock bajo), **50 usuarios** y **50 pedidos** de enero de 2025 a septiembre de 2026.
- Cada fichero empieza con un comentario que resume su contenido (formatos, idiomas, rangos de precio, cupones usados, métodos de envío...), lo que facilita mucho preparar las pruebas.
- Los campos encajan con lo que ya esperaban `BookCard`, `useBooks` y el carrito, así que no hubo que tocar los componentes.
- La coherencia de los importes se comprobó a fondo más adelante (prompt 3), donde solo apareció un pedido con un céntimo de diferencia por redondeo.

**Valoración**: correcta.

---

### Prompt 2: estilos generales y módulos CSS por componente

```
Seguimos con "Relatos de Papel". Header, Footer y Landing ya tienen estilos hechos
a mano: fondo azul noche (#1b2536), detalles color cuero (#c58a5b), texto crema y
Playfair Display para los títulos.

Tarea:
- Crea unos estilos generales en src/styles/index.css que coincidan con los que
  ya hay: la paleta y las tipografías como variables CSS (--color-bg,
  --color-accent, --font-title...), box-sizing y estilos base de body, enlaces y
  botones.
- Crea un módulo CSS (<Nombre>.module.css) en la carpeta de cada componente:
  BookList, BookCard, SearchBar, Stars, Carrito, CarritoItem y OrderList.
- Haz lo mismo con cada vista que lo necesite: Home, BookDetail, Checkout,
  Profile y NotFound.
- Todos los módulos deben usar las variables generales, nada de colores escritos
  a mano, y los componentes deben importar sus estilos con
  import styles from './<Nombre>.module.css'.
- Diseño responsive: la rejilla de libros y el carrito tienen que verse bien en
  móvil.
```

**Resultado** (commits `7461d11` y `e7eae53`, y los módulos de las vistas en las ramas de cada una):

- Centralizó la paleta en `index.css` con variables de color (`--color-bg`, `--color-bg-soft`, `--color-border`, `--color-text`, `--color-text-dim`, `--color-accent`, `--color-error`...) y de tipografía (`--font-title` y `--font-body`).
- Creó un `.module.css` por componente y por vista, todos en la misma carpeta que su `.jsx`, con nombres de clase locales para que no choquen entre sí.
- La rejilla de libros usa `grid` con `auto-fill`, de modo que se adapta sola al ancho de la pantalla, y el panel del carrito mide como mucho 400 px (`min(400px, 100%)`), así que en móvil ocupa todo el ancho.
- Quedaron pendientes Header, Footer, Landing y Login, que seguían con CSS global y su propia copia de la paleta. Se pasaron a módulos en el prompt 3.

**Valoración**: correcta.

---

### Prompt 3: verificación de datos mock y unificación de estilos

```
Contexto: SPA "Relatos de Papel" (librería online) con React 19, Vite y React Router 7.
Estructura: src/components/<Componente>/ (Carrito, CarritoItem, BookList, BookCard,
SearchBar, Stars, OrderList, Header, Footer), src/views/<Vista>/, src/context/,
src/hooks/, src/data/ y src/styles/index.css.

Tarea 1 — Datos mock (src/data):
- books.js (500 libros), users.js (50 usuarios) y orders.js (50 pedidos) simulan el
  back-end. Verifica que son coherentes entre sí: ids únicos, cada pedido apunta a un
  usuario y a libros que existen, títulos/autores/precios del pedido coinciden con el
  catálogo, y subtotal + envío − descuento del cupón = total según las reglas de
  src/utils/checkout.js.
- Corrige cualquier incoherencia y dame un resumen de lo encontrado.

Tarea 2 — Estilos:
- Crea unos estilos generales en src/styles/index.css que coincidan con la línea
  visual actual (paleta azul noche y cuero, Playfair Display para títulos), como
  variables CSS reutilizables.
- Cada componente y cada vista que lo necesite debe tener su propio módulo CSS
  (<Nombre>.module.css) en su carpeta. Convierte los CSS globales que quedan
  (Header, Footer, Landing, Login) a módulos y elimina las paletas duplicadas para
  que usen las variables generales.
- No cambies el aspecto visual. Al terminar, comprueba que build y lint pasan.
```

**Resultado** (commits `5df9e9a` y `3496f29`):

- **Datos**: la IA escribió un script que comprueba ids y emails únicos, que pedidos, usuarios y libros sean coherentes, el formato y el stock, que ningún pedido sea anterior al alta de su usuario y que los importes coincidan con la función `calculateTotalPrice` de `checkout.js`. De 600 registros, encontró **una incoherencia**: el pedido 46 tenía un total de 11,99 € y la aplicación calcula 11,98 €, porque el 15 % de 14,10 € es 2,115 € y se redondeaba distinto. Lo corrigió y volvió a ejecutar el script, ya sin incidencias.
- **Estilos**:
  - Añadió la variable `--content-width` a `index.css`.
  - Convirtió Header, Footer, Landing y Login a CSS Modules, que ahora usan las variables generales en vez de su propia copia de la paleta.
  - Comparó capturas antes y después para comprobar que el aspecto no cambiaba.
- **Errores que encontró de paso**:
  - El mensaje de error del login no tenía estilo: el CSS esperaba `role="alert"` y el JSX no lo tenía.
  - En la Landing, una regla de `h2` agrandaba los títulos de las tarjetas de libros.
  - La fuente Playfair Display no se cargaba en ningún sitio.

  Los tres se corrigieron.

**Valoración**: correcta.

---

### Prompt 4: revisión y mejora del enrutado

```
Ya tenemos hecho el enrutado con React Router 7 en src/routes/AppRouter.jsx:
- Públicas: / (Landing), /login, /home, /books/:bookId, * (NotFound).
- /home, /books/:bookId, /checkout y /profile comparten Layout (cabecera + carrito)
  mediante rutas anidadas con <Outlet />.
- /checkout y /profile están protegidas con ProtectedRoute, que redirige a /login
  guardando la ruta de origen.
- El login correcto redirige a /profile (o a la ruta de origen).

Revisa AppRouter, Layout, ProtectedRoute y Login y ayúdanos a perfeccionar el
enrutado: casos límite (usuario logueado que entra en /login, ids de libro que no
existen, rutas desconocidas dentro y fuera del Layout, carrito solo en Home y Libro),
navegación con NavLink y redirecciones. Propón cada mejora justificada, aplícala y
comprueba que build y lint pasan.
```

**Resultado** (commit `ba7e4f7`):

| Mejora                                                                           | Justificación                                                                                                                                                                      |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Corregido un fallo: al cerrar sesión se acababa en `/login` en vez de en `/`** | React Router 7 aplica `navigate()` como transición. `setUser(null)` se pintaba antes, y `ProtectedRoute` redirigía al login. Ahora ambos cambios van en el mismo `startTransition` |
| Ruta `*` dentro de `Layout`                                                      | El 404 muestra la cabecera y se puede seguir navegando                                                                                                                             |
| El carrito se cierra al cambiar de ruta                                          | Si estaba abierto y se pulsaba "Atrás", seguía abierto en la otra vista                                                                                                            |
| Scroll arriba en cada cambio de ruta                                             | Antes solo lo hacía la vista de libro                                                                                                                                              |
| `NavLink` "Catálogo" en la cabecera                                              | Antes solo se volvía al catálogo pulsando el logo; además, marca la sección activa                                                                                                 |
| `replace: true` al pagar y al cerrar sesión                                      | Con "Atrás" no se vuelve a un pedido ya pagado ni al perfil después de salir                                                                                                       |

Comprobó en el navegador cada caso límite: el 404, un id de libro inexistente, el acceso protegido con vuelta a la ruta de origen, `/login` con sesión iniciada, el carrito con "Atrás" y "Adelante" y el logout.

**Valoración**: parcialmente correcta. Las mejoras eran todas válidas, pero la primera prueba del carrito con "Atrás" no era fiable y hubo que repetirla.

---

### Prompt 5: revisión según los criterios de evaluación

```
Revisa todo el proyecto para confirmar que cumple los criterios de evaluación que
dependen del código, para optar a la máxima nota:

1. Mínimo diez componentes funcionales de React con JSX.
2. Uso de useState, useEffect y useContext.
3. Un custom hook usado en algún componente funcional.
4. Uso correcto de React Router con al menos cuatro rutas.
5. Vistas con la funcionalidad mínima:
   - Landing.
   - Login sin registro; al iniciar sesión redirige al perfil.
   - Home con barra de búsqueda que filtra solo por título; clic en un libro lleva
     a su vista.
   - Vista de libro con detalle y "Añadir al carrito" (solo desde aquí, nunca
     desde Home).
   - Carrito visible en Home y en Libro, con eliminar y proceder al checkout.
   - Checkout protegido con resumen; al pagar: window.alert, vaciar carrito y
     redirigir a Home, en ese orden.
   - Perfil protegido con los datos del usuario y los últimos cinco pedidos.
6. Datos mock en ficheros JS, sin peticiones HTTP.
7. Despliegue en Vercel (vercel.json con rewrite para la SPA).

Para cada criterio indica: cumple / no cumple / mejorable, el archivo y la línea
que lo demuestra, y qué cambiarías. Termina con una lista priorizada de mejoras.
```

**Resultado**: una tabla con cada criterio, su estado y el archivo y la línea que lo demuestran.

- **Se cumplen los siete criterios**: 20 componentes, los tres hooks principales (además de `useRef` y `useCallback`), tres custom hooks (`useBooks`, `useLocalStorage` y `useOrders`), 7 rutas con rutas anidadas y protegidas, todas las vistas y ninguna petición HTTP.
- **Mejorable**: la rama `main` estaba desactualizada respecto a `develop`, de modo que el despliegue de Vercel no tenía ni Checkout ni Perfil.
- **Sospecha de un fallo visual** en el pago, que se comprobó en el prompt 6.
- Lista priorizada de mejoras: llevar los cambios a `main` y comprobar Vercel, este documento, las pruebas en el navegador y los puntos a explicar en el vídeo.

**Valoración**: correcta.

---

### Prompt 6: pruebas de la aplicación con Claude in Chrome

```
Ya hemos hecho una prueba manual a fondo de la app, pero queremos que la pruebes tú
con Claude in Chrome para verificar que no nos dejamos nada. Arranca el servidor de
desarrollo y recorre:

1. Landing y sus enlaces.
2. Login con credenciales incorrectas (mensaje de error) y correctas (usa un usuario
   de src/data/users.js) → debe llevar a /profile.
3. Home: búsqueda por título (con y sin tildes, sin resultados), "Ver más".
4. Detalle de libro: datos, añadir al carrito, libro agotado, id inexistente.
5. Comprobar que desde Home no se puede añadir al carrito.
6. Carrito en Home y Libro: abrir, eliminar, ir al checkout; que no aparezca en
   otras vistas.
7. Acceder a /checkout y /profile sin sesión → redirige a /login.
8. Checkout: resumen, cupones válidos e inválidos, métodos de envío y pago:
   alerta → carrito vacío → redirección a /home, en ese orden.
9. Perfil: datos y últimos 5 pedidos, con el pedido recién hecho el primero.
10. F5 en cada vista (sesión, carrito y pedidos se mantienen), logout y 404.

Dame una tabla con cada prueba, resultado (OK / falla) y, si falla, la causa y el
archivo afectado.
```

**Resultado** (commit `6dfa2ab` con los arreglos):

- **Las 10 pruebas pasan**: el buscador funciona igual con y sin tildes, los cupones y los métodos de envío calculan bien el total, se guarda el pedido nuevo (#0051) y aparece el primero en el perfil, y la sesión, el carrito y los pedidos se mantienen al pulsar F5.
- **Para comprobar el orden del pago** sin que la alerta bloqueara el navegador, la IA sustituyó `window.alert` por una función que registraba el estado en ese momento. En la alerta, el carrito todavía tenía los libros y la ruta era `/checkout`; al final, la ruta era `/home` y el carrito estaba vacío. **El orden era el correcto.**
- **Encontró un fallo visual**: al pagar se pintaba un instante "Tu carrito está vacío" antes del catálogo. Es la misma causa que el fallo del logout. Se corrigió y se volvió a probar.
- **Mejora propuesta y aplicada**: un mensaje cuando la búsqueda no encuentra ningún libro.
- **Decisión que deja al grupo**: el carrito se mantiene al cerrar sesión.

**Valoración**: correcta.

---

### Prompt 7: animación simétrica de cierre del carrito (con Google Antigravity)

```
El carrito se abre con un efecto de entrada desde la derecha hacia la izquierda,
pero cuando se cierra lo hace de forma abrupta. Quiero que el cierre sea igual
que el efecto de entrada pero invertido (desplazamiento de la izquierda a la
derecha) simulando que aparece y desaparece por el lateral derecho de la pantalla.
```

**Resultado**:

- Detectó las dos causas del cierre abrupto: `Layout.jsx` desmontaba `<Carrito />` en cuanto `isCarritoOpen` pasaba a `false` (destruyendo el `<dialog>` antes de poder animar) y `Carrito.module.css` solo definía un `@keyframes slide-in` de entrada.
- Mantuvo `<Carrito />` montado mientras `hasCarrito` es verdadero, sincronizando `showModal()` y `close()` desde `useEffect`, y sustituyó `@keyframes` por transiciones CSS de entrada y salida en la *top layer* (`@starting-style`, `transition-behavior: allow-discrete`, `overlay`, fundido de `::backdrop` y respeto a `prefers-reduced-motion`).
- **Iteración tras revisión**: la primera versión incluía unas 60 líneas de JavaScript como fallback para navegadores sin soporte nativo de salida en `top-layer` (Firefox y Safari). Al revisar el código, preguntamos para qué servían esas funciones y decidimos simplificarlo para dejar toda la animación únicamente en `Carrito.module.css`, verificando de nuevo `npm run lint` y `npm run build`.

**Valoración**: parcialmente correcta (la primera solución funcionaba pero introducía complejidad extra no deseada; tras pedir la simplificación, el resultado final quedó limpio y en CSS puro).

---

## Conclusiones

- La IA nos ha ahorrado sobre todo el trabajo más repetitivo: generar y comprobar los datos mock y escribir y ordenar el CSS.
- Donde más valor ha aportado ha sido en **encontrar fallos que no habíamos visto** en nuestras pruebas manuales: el pedido con el total mal redondeado, el logout que acababa en `/login`, el parpadeo del checkout y el mensaje de error del login sin estilo.
- Sus propuestas hay que revisarlas siempre, tanto para detectar datos o pruebas incorrectas como para evitar complejidad innecesaria (como el fallback en JavaScript del carrito que decidimos simplificar a CSS puro).
