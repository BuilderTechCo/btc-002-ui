---
title: Accesibilidad
sidebar_label: Accesibilidad
---

# Accesibilidad

Objetivo: WCAG 2.2 AA. La verificación se apoya en el addon de axe de Storybook, los tokens de contraste y las pruebas de componentes con Testing Library.

## Teclado y foco

- Todos los controles son navegables con `Tab` y activables con `Enter`/`Space`.
- `:focus-visible` usa `--btc-focus-ring-*`; nunca se elimina sin alternativa.
- `Dialog` gestiona foco, `Escape` y retorno al disparador; `DropdownMenu` implementa el patrón APG de menú (roving tabindex, flechas/Home/End, type-ahead, `Escape` restaura el foco y `Tab` cierra); `Tooltip` abre con el foco de su trigger y cierra con `Escape` o blur.
- `Toast` usa un único `role="status"` (polite implícito) y pausa el auto-cierre durante hover o foco-within. Las ramas loading de los 11 widgets de dominio y de `Table` se anuncian con `role="status"`; `Table` además expone `aria-busy="true"` y conserva su caption.

## Contraste

| Elemento           | Par                           | Resultado documentado        |
| :----------------- | :---------------------------- | :--------------------------- |
| Botón primario     | `coral-600` + blanco          | AA ✅                        |
| Texto principal    | `warm-950` sobre `canvas-100` | AA ✅                        |
| Bordes y divisores | `warm-300`/`warm-400`         | No exigen contraste de texto |

Los ratios y excepciones están en la documentación de referencia (`docs/TOKENS.md`, `DOCS_COMPLIANCE_SUMMARY.md`). `check:contrast` no existe en este repositorio; `check:cvd` sí: `pnpm check:cvd` verifica ΔE ≥ 8 en los pares categóricos bajo protanopia, deuteranopia y tritanopia.

## Semántica

- Usa elementos nativos: `<button>`, `<a>`, `<label>`, `<table>`.
- Los compound components renderizan elementos semánticos (`Card.Title` → `h3`).
- Iconos decorativos: `aria-hidden`; informativos: `aria-label`.

## Checks disponibles

```bash
pnpm test:storybook   # axe por story en Chromium
pnpm test             # foco, teclado y ARIA con Testing Library
pnpm check:design     # tokens y guardarraíl visual
```

La revisión manual sigue siendo necesaria en lectores de pantalla y en modo `prefers-reduced-motion`.

## Decisiones documentadas

Estas decisiones se revisaron en la auditoría de accesibilidad y se conservan deliberadamente:

- **`Tooltip`**: no usa portal; si el contenedor tiene `overflow: hidden`, el tooltip puede recortarse. Se evaluará un portal opcional en una versión futura. Además, el trigger debe ser focuseable por teclado: si no lo es, el tooltip no se abre con Tab y el componente avisa en desarrollo.
- **`Select`**: el `<select>` nativo queda oculto con `aria-hidden` y el combobox propio expone `role="combobox"`, `aria-expanded` y `aria-activedescendant`.
- **`Switch`**: usa `<button role="switch" aria-checked>`; es un patrón ARIA válido y conserva `:focus-visible`.
- **`Breadcrumbs`**: el elipsis es decorativo (`aria-hidden="true"`).
- **`NavLink`**: mantiene el `<a>` nativo y maneja `Enter`/`Space` para conservar el comportamiento del componente; el foco visible es global.

Ninguna de estas decisiones bloquea la publicación; son mejoras evolutivas, no violaciones WCAG.
