# SPEC 01 — Home del feed de OpenDayCare

> **Status:** Implementado
> **Depends on:** Ninguna
> **Date:** 2026-11-17
> **Objective:** Implementar la maqueta del feed como home (`/`) con apariencia idéntica en escritorio y navegación responsiva, usando datos mock y sin base de datos ni autenticación.

## Por qué existe esta spec

La maqueta `references/pantallas/feed.dc.html` usa estilos inline y artefactos del bundler de mockups. Portarla a Next 16 exige decidir dónde vive la paleta, cómo se cargan las fuentes y qué se hace con los enlaces. Esta spec congela esas decisiones antes de escribir código.

## Scope

**In:**

- Ruta `/` con el feed completo: sidebar, encabezado «Buenas, Caro», composer, separador «PUBLICADO HOY» y las 3 publicaciones (logro, actividad con foto, anuncio).
- Traducción de los estilos inline a clases Tailwind y tokens `@theme` en `app/globals.css`.
- Fuentes Fredoka y Nunito cargadas con `next/font/google`, sin `<link>` externos.
- Datos mock tipados en `_data/mock/mock.ts` (usuario, ítems del nav, publicaciones y contadores).
- Iconos SVG inline copiados del mockup, sin dependencias nuevas.
- Navegación responsiva: sidebar fija de 248px desde `md` en adelante; por debajo, botón hamburguesa que abre un drawer deslizante.
- Enlaces placeholders (`href="#"`) sin navegación real.
- Verificación con `npm run build`, `npx tsc --noEmit` y capturas Playwright a 1440×900 y 390×844.

**Out of scope (for future specs):**

- Base de datos, persistencia, API routes o fetch.
- Autenticación, `proxy.ts` ni DAL `verifySession()`.
- Rutas reales para «Nueva publicación», «Editar», «Cerrar sesión», detalle de publicación, foto, Niños, Avisos o Mi cuenta.
- Acciones funcionales: dar like, comentar, editar, subir fotos.
- Modo oscuro: se elimina la media query `prefers-color-scheme: dark` actual.
- `support.js` y `<template id="__bundler_thumbnail">`: artefactos del bundler de maquetas, no del producto.
- Imágenes reales: la foto se mantiene como el placeholder punteado del mockup.

## Data model

```ts
// _data/mock/mock.ts — solo datos y tipos, sin JSX ni importaciones de componentes
export type IconKey = "feed" | "children" | "notices" | "account";

export type NavItem = {
  label: string; // "Feed", "Niños", "Avisos", "Mi cuenta" (texto visible)
  href: string; // siempre "#"
  icon: IconKey;
  active?: boolean; // true solo en el ícono "feed"
};

export type Author = {
  initials: string; // "M", "C"
  name: string; // "Mateo", "Anuncio general"
  avatarClass: string; // clase Tailwind con el color de fondo del mockup
};

export type PostKind = "achievement" | "activity" | "announcement";

export type Post = {
  id: string;
  kind: PostKind;
  author: Author;
  time: string; // "14:20", "09:40", "07:50"
  postedBy: string; // "publicado por vos"
  audience: string; // "familia de Mateo" | "toda la sala"
  body: string;
  likes: number; // 3, 5, 8
  comments: number; // 1, 2, 0
  photoCaption?: string; // "Foto · pintando con témperas"
};

export const currentUser = {
  initials: "C",
  name: "Caro Giménez",
  role: "Maestra · Soles",
  roomLabel: "GUARDERÍA · SALA SOLES",
  greeting: "Buenas, Caro",
  childrenAndDate: "12 niños · martes 17 jun",
};

export const navItems: NavItem[] = [
  /* 4 ítems, activo el de ícono "feed" */
];
export const posts: Post[] = [
  /* 3 posts en orden descendente */
];
```

Convenciones:

- Texto de interfaz en español; identificadores y valores de tipos en inglés.
- Los literales de `IconKey` (`"feed"`, `"children"`, `"notices"`, `"account"`) y de `PostKind` (`"achievement"`, `"activity"`, `"announcement"`) son referencias internas: nunca se renderizan. Las etiquetas visibles (`"Niños"`, `"LOGRO"`, etc.) se resuelven por separado.
- `href` siempre `"#"`; las rutas reales se definen en otra spec.
- La fecha es texto literal del mockup, no un objeto `Date`.
- `avatarClass` guarda clases Tailwind ya existentes en `@theme`, no hex sueltos.

## Implementation plan

1. Leer `node_modules/next/dist/docs/01-app/01-getting-started/13-fonts.md`, `11-css.md` y `05-server-and-client-components.md`; confirmar que `Fredoka` y `Nunito` están exportados por `next/font/google` en esta versión. No modifica archivos.
2. Crear `_data/mock/mock.ts` con los tipos y constantes anteriores. Verificación: `npx tsc --noEmit` sin errores; el prefijo `_` excluye la carpeta del ruteo.
3. Crear `app/_components/feed/icons.tsx` con los SVGs del mockup como componentes que aceptan `className`. Sin dependencias npm.
4. Reemplazar `app/globals.css`: quitar Geist y el bloque dark, definir los tokens `@theme` de la paleta (`#F6ECDF`, `#FFFDF9`, `#ECE0D0`, `#F2937A`, `#D9583C`, `#3F362E`, etc.) y las reglas base (`box-sizing`, `body` con Nunito, scrollbar de 10px).
5. Actualizar `app/layout.tsx`: cargar `Fredoka` y `Nunito` con `next/font/google`, exponer sus variables CSS, poner `lang="es"` y metadata en español, conservar `LayoutProps<"/">`.
6. Crear `app/_components/feed/post-card.tsx`: tarjeta parametrizada por `Post`, badge según `kind`, bloque de foto opcional y footer de acciones con los iconos. Si supera ~50 líneas, extraer el footer a otro archivo.
7. Crear `app/_components/feed/feed-sidebar.tsx` con `"use client"` y `useState`: sidebar fija en `md+`, hamburguesa y panel deslizante con overlay en móvil; el panel se cierra al elegir un ítem.
8. Reemplazar `app/page.tsx` para importar `@/_data/mock/mock` y componer sidebar + main + encabezado + composer + separador + lista de `posts`. Verificación manual: `npm run dev` sirve `/` sin errores en consola.

## Acceptance criteria

- [x] `npm run build` termina sin errores.
- [x] `npx tsc --noEmit` termina sin errores.
- [x] Al abrir `/` a 1440×900 no aparece el scaffold de `create-next-app`.
- [x] La vista a 1440×900 muestra sidebar de 248px, columna central de 760px, saludo, composer y 3 publicaciones.
- [x] La captura `.playwright-mcp/feed-desktop.png` coincide con el mockup en paleta, tipografías Fredoka/Nunito, radios y espaciados.
- [x] Los colores del mockup están como tokens `@theme` en `app/globals.css`, no como valores arbitrarios repetidos.
- [x] No queda ninguna referencia a Geist ni a `prefers-color-scheme` bajo `app/`.
- [x] A 390×844 el sidebar está oculto, existe un botón hamburguesa y el drawer se abre y se cierra al elegir un ítem.
- [x] La captura `.playwright-mcp/feed-mobile.png` no muestra desbordamiento horizontal.
- [x] Los literales de `IconKey` y `PostKind` están en inglés y no aparecen en el texto renderizado.
- [x] Todos los enlaces usan `href="#"`; ninguno apunta a un archivo `.dc.html`.
- [x] El texto visible coincide literalmente con el mockup, incluidos «12 niños · martes 17 jun» y los contadores 3/5/8 y 1/2/0.
- [x] No se creó ninguna carpeta `data/` y no se agregaron dependencias npm.

## Decisions

- **Sí:** clases Tailwind + tokens `@theme`. Preferencia del usuario sobre el calcado con estilos inline; el desvío visual se controla con capturas.
- **Sí:** identificadores y valores de tipos en inglés (`IconKey`, `PostKind`). El texto renderizado sigue siendo el del mockup en español; se pide código limpio con referencias internas homogéneas.
- **Sí:** `next/font/google` para Fredoka y Nunito. Fuentes auto-hospedadas, sin peticiones a Google en runtime.
- **Sí:** `_data/mock/mock.ts`, un solo archivo por ahora. El guion bajo evita que App Router lo trate como ruta.
- **Sí:** drawer hamburguesa en móvil. El usuario lo prefirió sobre la barra inferior; el estado vive aislado en un componente cliente.
- **Sí:** escritorio idéntico **y** responsive. El breakpoint `md` preserva la maqueta en pantallas grandes.
- **Sí:** SVG inline. Trazo idéntico y cero dependencias.
- **Sí:** enlaces `href="#"`. Esta spec es una maqueta visual; las rutas reales se abren en otra spec.
- **No:** base de datos, autenticación ni `proxy.ts`. Pedido explícitamente fuera de alcance.
- **No:** rutas stub ni `support.js`/thumbnail. No aportan a la maqueta del producto.
- **No:** modo oscuro. El mockup es solo claro.

## Risks

| Riesgo                                                                                | Mitigación                                                                                                               |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Fredoka` o `Nunito` no disponibles en `next/font/google`, o sin red durante el build | Paso 1 verifica los exports; si falla, evaluar `next/font/local` con los woff2 o volver a `<link>` y registrar el cambio |
| Desvío visual al convertir estilos inline en utilidades                               | Comparación obligatoria de la captura de escritorio contra `references/pantallas/feed.dc.html`                           |
| El `"use client"` del drawer arrastre toda la página al cliente                       | Aislarlo en `feed-sidebar.tsx`; `page.tsx` y `post-card.tsx` siguen siendo componentes servidor                          |
| El drawer provoque scroll lateral en móvil                                            | Panel en `position: fixed` con overlay y `overflow` controlado mientras está abierto                                     |

## Lo que **no** incluye esta spec

- Base de datos ni autenticación.
- Navegación funcional a otras pantallas.
- Like, comentarios, edición ni subida de fotos.
- Modo oscuro.
- Artefactos del bundler de maquetas (`support.js`, thumbnail).

Cada uno de esos puntos, si llega, va en su propia spec.
