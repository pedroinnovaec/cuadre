# Cuadre — mate financiera para emprendedores

Marca, paleta y tono: ver `BRAND.md`. Pantalla principal: Ruta visual de dos caminos (con sueldo / mi negocio), 8 niveles cada uno, del 0 al 7 (`#/ruta`). Cada nivel muestra un diagrama grande, una frase corta y los botones «Probar con mi sueldo/ventas» y «Profundizar» (el detalle, plegado). Lógica en `src/ruta/progreso.ts` y `src/visual/` (diagramas y modelos puros con pruebas); límite de texto en `docs/limite-texto.md`.

PWA mobile-first en español para emprendedores de Ecuador. Didáctica primero: cada número trae "¿Qué significa esto para tu negocio?" y una alerta accionable.

## Ejecutar
    npm install
    npm run dev             # desarrollo
    npm test                # pruebas (core, ruta, visual, storage)
    npm run lint            # oxlint src
    npm run build           # producción (PWA) en dist/
    npm run build:artifact  # versión de una sola carpeta (base './') en dist-artifact/
    npm run contraste       # contraste WCAG de la marca, escribe docs/contraste.md
    node scripts/limite-texto.mjs  # palabras por pantalla (requiere build y Playwright en /tmp/pw)
    npm run gen:niveles     # regenera contenido de niveles

## Arquitectura (por capas, de adentro hacia afuera)
1. `src/core/` — motor puro en TypeScript (sin React). Fórmulas, diagnóstico, parámetros tributarios. Con tests. Es lo que mañana se reutiliza en un backend, reportes PDF o planes de pago.
2. `src/content/` — contenido editable separado del código: lecciones y checklist tributario.
3. `src/pages`, `src/components`, `src/hooks` — interfaz React. Persistencia en localStorage (`useLocalStorage`, con validación de lo guardado).
   - `src/ruta/` — lógica de las dos rutas (progreso, límites por nivel, pruebas).
   - `src/visual/` — diagramas, pictogramas y modelos de cálculo para dibujar cada nivel.
   - `src/brand/` — tokens de color y colores por nivel.
   - `docs/` — auditoría, contraste, límite de texto, agentes y propuesta de rediseño.
   - `.claude/agents/` — agentes del proyecto: cuadre-disenador, cuadre-revisor-texto, cuadre-auditor-codigo.
4. Futuro: sustituir localStorage por API/BD (Supabase o similar) sin tocar `core`; exportar reportes; asesoría y pagos.

## Mapa de pantallas
Ruta · Mi sueldo (`/sueldo`, con segundo ingreso) · Perfil y ajustes (`/perfil`) · Agenda (`/agenda`, también desde la campana de la cabecera y la Ruta) · Crédito (`/credito`, en el menú Calculadoras y en el nivel Financiarme de empresa) · Inicio (`/diagnostico`: perfil + diagnóstico) → Precio y margen · Equilibrio · Flujo de caja · ROI · Compras (OC) · Aprende (lecciones) · Tributario (checklist + parámetros editables).
Flujo recomendado: Inicio → ver alertas → calculadora relacionada → lección relacionada.

## Modelo de datos (MVP, local)
- `PerfilNegocio`: ventas, costo de ventas, costos fijos, efectivo, inventario, precio promedio, costo variable unitario.
- `ParametrosTributarios`: IVA, régimen, retención, mes de cierre, noveno dígito RUC (todos editables).
- Estado del checklist: mapa id → marcado.

## Fórmulas (src/core/formulas.ts)
- Margen bruto = (precio − costo) / precio. Margen sobre costo = (precio − costo) / costo. Ej.: costo 60, precio 100 → 40 % vs 66,7 %.
- Precio para margen m = costo / (1 − m).
- Punto de equilibrio (unid.) = costos fijos / (precio − costo variable unitario), redondeado hacia arriba.
- Días de supervivencia = efectivo / (egresos mensuales / 30). Flujo: saldo_t = saldo_{t−1} + ingresos − egresos, con crecimiento opcional.
- ROI = (retorno − inversión) / inversión; recuperación = inversión / retorno mensual.
- OC: stock de seguridad = demanda diaria × días de seguridad; punto de reorden = demanda × entrega + seguridad; cantidad = demanda × (ciclo + entrega) + seguridad − stock actual (respeta mínimo del proveedor).
- Rotación = costo de ventas / inventario promedio; días de inventario = días / rotación.

## Aviso
Contenido tributario: orientación educativa y simulación; no reemplaza a un contador. Tarifas y fechas son parámetros editables y deben verificarse en el SRI.

## Pendientes conocidos
Pruebas de UI; confirmar los parámetros normativos marcados «por confirmar» (solo se ven en Profundizar); calculadoras nuevas de niveles 5 y 7; calendario de declaración editable por año.

## Entorno y perfil
`data-entorno="dependencia|empresa"` en `<html>` cambia el color de toda la app (`src/brand/entorno.css`); se deduce de la ruta o del selector «Con sueldo / Mi negocio». El perfil (`cuadre.perfilUsuario`, hook `usePerfilUsuario`) guarda noveno dígito, régimen, fechas y tamaño de letra (13/14/16 px).

## Agenda, Crédito y límite de texto
- Agenda: `src/pages/Agenda.tsx`, `src/agenda/`, `src/core/agenda.ts`. «Ya lo hice» llama `useTranquilidad().cumplir`. La campana (`useConteoAgenda`) cuenta fechas pronto/urgente. El estado vacío usa `perfil.configurado` (se pone en true al guardar en `/perfil`).
- Crédito: `src/pages/Credito.tsx`, `src/credito/`, `src/content/ecuador/bancos.ts`. Cuota fija arriba; tasa, plazo y costos en «Ajustar»; fuentes y tabla en «Profundizar». Simulación, no oferta de ninguna entidad.
- `node scripts/limite-texto.mjs` mide los 16 niveles (objetivo 25) y las pantallas /agenda y /credito con y sin datos (límite 40), con Profundizar cerrado.
- Pendientes: ver «Estado tras feedback de Pablo» en `docs/auditoria-2026-12-14.md`.
