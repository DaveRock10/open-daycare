<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# open-daycare

App de guardería (español) sobre Next 16 App Router. Hoy `app/` es el scaffold de `create-next-app`: la especificación real está en `references/` y hay que implementarla.

## Configuración que no es la default

- Next 16.4.6, React 19.3, TS `strict`, Turbopack.
- `next.config.ts` activa `cacheComponents`, `partialPrefetching` y `experimental.agentFeedback`. Eso cambia patrones: leer `cookies()`/`headers()` obliga a `<Suspense>`; `use cache` no puede llamar `cookies()` (usar `use cache: private` o extraer el valor).
- Tailwind v4 entra por el loader `@tailwindcss/turbopack` declarado en `next.config.ts`. No hay `tailwind.config.*` ni PostCSS: no los crees. Los tokens viven en `app/globals.css` (`@theme`).
- Next 16 renombró `middleware.ts` → `proxy.ts` (el viejo está deprecado). Los props de ruta usan tipos generados (`LayoutProps<"/">`, `PageProps<...>`), no interfaces escritas a mano.
- Auth/rutas protegidas: `proxy.ts` solo para chequeo optimista de cookie; la barrera real es un DAL `server-only` (`verifySession()` con `cache` de React). Nunca en `layout.tsx` (no se re-renderiza al navegar y no frena a los hijos).

## Comandos

```bash
npm run dev          # next dev
npm run build        # build + typecheck (verificado: pasa)
npm run lint         # eslint plano, falla hoy (ver trampas)
npx tsc --noEmit     # typecheck suelto; no hay script para esto
```

No hay runner de tests configurado: no inventes `npm test`.

## Trampas

- `npm run lint` falla hoy por `references/pantallas/support.js` (runtime vendorizado de los mockups), no por código del app. No lo "arregles" tocando el archivo: el fix es ignorar `references/**` en `eslint.config.mjs`.
- `node` no está en el PATH de bash (repo en `/mnt/c`); `npm`/`npx` sí funcionan.
- Los bloques `BEGIN:nextjs-agent-rules` (y el de feedback, si `experimental.agentFeedback` está activo) los escribe `next dev` y los restaura si se borran. Edita solo fuera de los marcadores y commitea `AGENTS.md` junto con tu trabajo.
- `opencode.json` fija el MCP de Playwright con ruta absoluta de esta máquina (`/home/david/.local/bin/playwright-mcp`, startup 60s): no lo cambies por un comando portable sin motivo.

## Fuentes de verdad

- Docs de la versión instalada, offline: `node_modules/next/dist/docs/` (p. ej. `01-app/02-guides/authentication.md`). Más fiable que tu memoria o la web.
- Context7 MCP para docs de librerías concretas.
- UI: `references/pantallas/*.dc.html` son mockups navegables (copys en español, fuentes Fredoka/Nunito) y `references/screenshots/` las capturas. Código e identificadores en inglés; texto de interfaz en español.

## Playwright

- Screenshots y cualquier artefacto de Playwright van en `.playwright-mcp/` en la raíz (ignorado por git). Nada suelto en la raíz ni en `references/`.

## Git

- Mensajes de commit en español (`Se agregan reglas...`).

## Spec Driven Development

- Se usará la skill @spec para crear las especificaciones.
- Se usará la skill @speac-impl para hacer las implementaciones de las especificaciones.
- El agente `@spec-verifier` (`.opencode/agents/spec-verifier.md`) verifica, corrige y marca los checks de `## Acceptance criteria` de una spec con evidencia real: `npm run build`, `npx tsc --noEmit`, Context7/ docs offline de Next y capturas Playwright en `.playwright-mcp/`. Se invoca con `@spec-verifier <spec>`, por ejemplo `@spec-verifier specs/01-feed-home.md`.
- El comando `verify spec` ejecuta esa misma verificación: `verify spec <ruta-o-número>` (p. ej. `verify spec 01`). Si no se indica una spec, se elige la más reciente de `specs/*.md` y se dice cuál. El flujo corre los comandos y el MCP de las trampas anteriores, corrige lo subsanable sin cambiar el alcance, marca `- [x]` solo lo verificado e informa con una tabla criterio / PASS-FAIL / evidencia.

## Reglas de código

- Usar código limpio, nombres, funciones, variables, etcétera en inglés.
