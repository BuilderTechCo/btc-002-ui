---
title: 'Spec: @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->'
sidebar_label: 'Spec: @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->'
---

# Spec: @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

## Objective

Convertir el preview actual (`index.html`) en un contrato técnico verificable que el repositorio original pueda alcanzar como **v1.0.0**. La versión no se publica: es la meta de alineación entre el sistema de diseño y el paquete oficial.

**Usuario de esta spec:** el ingeniero que implemente v1.0.0 en el repo original y el agente que mantenga esta documentación.

**Success criteria**

1. Las 64 fichas tienen ficha técnica con tokens reales, estados y criterios verificables.
2. Cero contradicciones entre `tokens.css`, `globals.css`, `index.html` y `docs/`.
3. Los 6 validadores pasan y la documentación está enlazada sin rutas rotas.
4. El preview renderiza igual en light/dark a 375, 768 y 1440 px.

## Tech Stack

| Capa          | Tecnología                                                    |
| ------------- | ------------------------------------------------------------- |
| Tokens        | CSS custom properties (`tokens.css`)                          |
| Utilidades    | Tailwind v4 `@theme static` + `@theme inline` (`globals.css`) |
| Preview       | `index.html` estático + CSS compilado en `dist/`              |
| Validación    | Node scripts (`scripts/*.mjs`) + Chromium headless            |
| Documentación | Markdown en `docs/`                                           |
| Gestor        | pnpm 9 (`packageManager`)                                     |

## Commands

```bash
pnpm build              # genera dist/globals.css
pnpm build:docs         # genera dist/globals.css + dist/index.html + dist/tokens.css
pnpm test:storybook     # 69 pares WCAG AA, lee tokens.css en vivo
pnpm test:storybook          # 34 pares categóricos ΔE ≥ 8
pnpm build:docs        # 104 checks de estructura, tokens y docs
pnpm lint               # sin tokens legacy nuevos
node scripts/test-contrast-gate.mjs   # el gate falla con 1,00:1
pnpm dev:docs           # preview local en :4000
```

## Project Structure

```
tokens.css           → única fuente de verdad (primitivas + roles + aliases)
globals.css          → @theme, @layer base/components/utilities
index.html           → documentación viva y demos interactivas
dist/                → artefactos generados (no editar)
scripts/             → validadores y gates
src/lib/fonts        → ayudas de fuentes
docs/
  README.md          → índice de documentación
  DESIGN.md          → especificación visual canónica
  TOKENS.md          → referencia auto-generada de tokens
  FICHA-TECNICA.md   → (este plan) 64 fichas de componente ← docs/especificaciones/
  especificaciones/  → spec maestro + ficha técnica
  decisions/         → ADRs (ADR-001…006)
  tasks/             → plan.md + todo.md
  fundamentos/       → color, tipografía, espaciado, elevación, movimiento, iconografía
  componentes/       → índice y plantilla
  patrones.md, accesibilidad.md, contenido-y-voz.md, convencion-nombres.md, recursos.md
```

> Nota: los ADRs y el plan viven dentro de `docs/`, según la decisión del equipo. No hay `README.md` en la raíz: `docs/README.md` es el índice.

## Code Style

```css
/* ✅ correcto: rol semántico y token de escala */
.btn--primary {
  background: var(--color-btc-action-primary);
  height: var(--height-btc-btn-md); /* 44px */
  border-radius: var(--btc-radius-md); /* 8px */
}

/* ❌ incorrecto: hex suelto, medida nueva, !important */
.btn--primary {
  background: #c24229;
  height: 40px;
  border-radius: 10px !important;
}
```

Convenciones: prefijo `--btc-`, categoría en singular, rol, variante; sin `!important`; sin autorreferencias (`--x: var(--x)`); radios solo de la escala 2/4/8/12/16/24/full.

## Testing Strategy

| Nivel      | Qué cubre                     | Comando                                      |
| ---------- | ----------------------------- | -------------------------------------------- |
| Gateway    | Contraste y CVD               | `check:contrast`, `check:cvd`                |
| Integridad | Tokens, convención, docs      | `check-tokens`, `lint-tokens`, `validate:ds` |
| Regresión  | Gate que no enmascara fallos  | `test-contrast-gate`                         |
| Render     | Layout, foco, temas, overflow | Chromium headless a 375/768/1440             |

**Regla impeccable:** verificar el resultado renderizado, no solo el CSS. Toda ficha técnica debe poder comprobarse con un selector en `index.html`.

## Boundaries

- **Always:** ejecutar los 6 validadores antes de cerrar una tarea; actualizar la ficha técnica si cambia un token; documentar el _por qué_ en un ADR si cambia una decisión arquitectónica.
- **Ask first:** cambiar un token público, modificar la etiqueta de versión, ampliar el alcance de v1.0.0.
- **Never:** reintroducir `!important`, autorreferencias o hex en la capa semántica; borrar un ADR; editar `dist/` a mano.

## Success Criteria (verificables)

1. `docs/especificaciones/FICHA-TECNICA.md` cubre los 16 slugs y cada uno cita solo tokens existentes.
2. `grep` de `40 px`, `rounded-lg`, `h-10` sobre `docs/` y `index.html` devuelve 0 resultados para botones/campos/radios.
3. Los 6 validadores en verde y `pnpm build:docs` correcto.
4. 0 enlaces locales rotos en `docs/`.
5. `versionLabel = <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->` en `package.json` y en las cabeceras de documentación.

## Open Questions

- ¿Debe el repo original consumir `dist/globals.css` directamente o recompilar desde `tokens.css`? (Afecta al ADR-001.)
- ¿Se conserva `DESIGN-MANIFEST.json` al migrar a la doc del paquete oficial, o se regenera?
