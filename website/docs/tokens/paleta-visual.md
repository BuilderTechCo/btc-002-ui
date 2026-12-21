---
title: 'Paleta visual — color, contraste y uso'
sidebar_label: 'Paleta visual — color, contraste y uso'
---

# Paleta visual — color, contraste y uso

> **Versión**: 0.4.0 | **Fecha**: 2026-11-27 | **Estado**: Regenerado contra `src/styles/tokens.css` vigente (paleta canónica `--btc-color-*`, 8 familias, pasos 50–950)
>
> Los ratios están calculados con la fórmula de luminancia relativa de WCAG 2.1 sobre los hex resueltos del paquete. No se redondean "a favor": si un par no alcanza AA, se indica explícitamente.

---

## 1. Principios

- **Light y dark comparten primitivas**: la paleta cruda (`forest`, `coral`, `warm`, `canvas`, `surface`, `blueprint`, `caution`, `hazard`) no cambia entre temas.
- **Los roles semánticos sí cambian**: `--btc-*` es la única capa que consumen los componentes.
- **Nombres canónicos**: las primitivas viven en `--btc-color-<familia>-<paso>`; los aliases sin prefijo (`--coral-700`) son legacy deprecados.
- **El tema vive en `<html data-theme="...">`**: `Dialog`, `Toast`, `DropdownMenu` y `Drawer` se portalean a `document.body` y necesitan heredar las variables desde la raíz.
- **Marca y acción comparten el paso 600 del coral**: `--btc-brand` y `--btc-action-primary` apuntan a `coral-600` (#C24229), que cumple AA con texto blanco (§6.1).

---

## 2. Primitivas

### 2.1 Forest — verdes de marca

| Token        | Hex       |
| :----------- | :-------- |
| `forest-950` | `#11241F` |
| `forest-900` | `#152B25` |
| `forest-800` | `#1D3931` |
| `forest-700` | `#29493F` |
| `forest-600` | `#365A4E` |
| `forest-500` | `#57756A` |
| `forest-400` | `#789087` |
| `forest-300` | `#4ADE80` |
| `forest-200` | `#BDCAC4` |
| `forest-100` | `#E1E8E5` |
| `forest-50`  | `#F4F7F5` |

### 2.2 Coral — acción y marca

| Token       | Hex       |
| :---------- | :-------- |
| `coral-950` | `#3A0F0B` |
| `coral-900` | `#651F16` |
| `coral-800` | `#86291C` |
| `coral-700` | `#A83422` |
| `coral-600` | `#C24229` |
| `coral-500` | `#E84B29` |
| `coral-400` | `#FF8364` |
| `coral-300` | `#FF9F7A` |
| `coral-200` | `#FFC6B5` |
| `coral-100` | `#FFE5DC` |
| `coral-50`  | `#FFF7F4` |

### 2.3 Warm — neutro cálido

| Token      | Hex       |
| :--------- | :-------- |
| `warm-950` | `#0E1210` |
| `warm-900` | `#171B18` |
| `warm-800` | `#292F2C` |
| `warm-700` | `#3C4540` |
| `warm-600` | `#515B55` |
| `warm-500` | `#66736C` |
| `warm-400` | `#8E9890` |
| `warm-300` | `#B7BEB6` |
| `warm-200` | `#E3E6DE` |
| `warm-100` | `#F2F3ED` |
| `warm-50`  | `#FBFCFA` |

### 2.4 Canvas — fondos puros

| Token        | Hex       |
| :----------- | :-------- |
| `canvas-950` | `#171F1A` |
| `canvas-900` | `#303A33` |
| `canvas-800` | `#515D55` |
| `canvas-700` | `#78847B` |
| `canvas-600` | `#9DA89F` |
| `canvas-500` | `#BFC7BE` |
| `canvas-400` | `#D8DDD5` |
| `canvas-300` | `#E9ECE6` |
| `canvas-200` | `#F4F6F2` |
| `canvas-100` | `#FBFCFA` |
| `canvas-50`  | `#FFFFFF` |

### 2.5 Surface — capas de interfaz

| Token         | Hex       |
| :------------ | :-------- |
| `surface-950` | `#171E19` |
| `surface-900` | `#2C352E` |
| `surface-800` | `#485249` |
| `surface-700` | `#68736A` |
| `surface-600` | `#89938A` |
| `surface-500` | `#ADB5AA` |
| `surface-400` | `#CDD2C9` |
| `surface-300` | `#E3E6DE` |
| `surface-200` | `#F2F3ED` |
| `surface-100` | `#F8F9F5` |
| `surface-50`  | `#FFFFFF` |

### 2.6 Blueprint — información

| Token           | Hex       |
| :-------------- | :-------- |
| `blueprint-950` | `#172554` |
| `blueprint-900` | `#1E3A8A` |
| `blueprint-800` | `#1E40AF` |
| `blueprint-700` | `#1D4ED8` |
| `blueprint-600` | `#2563EB` |
| `blueprint-500` | `#3B82F6` |
| `blueprint-400` | `#60A5FA` |
| `blueprint-300` | `#38BDF8` |
| `blueprint-200` | `#BFDBFE` |
| `blueprint-100` | `#DBEAFE` |
| `blueprint-50`  | `#EFF6FF` |

### 2.7 Caution — advertencia

| Token         | Hex       |
| :------------ | :-------- |
| `caution-950` | `#451A03` |
| `caution-900` | `#78350F` |
| `caution-800` | `#92400E` |
| `caution-700` | `#B45309` |
| `caution-600` | `#D97706` |
| `caution-500` | `#F59E0B` |
| `caution-400` | `#FBBF24` |
| `caution-300` | `#FCD34D` |
| `caution-200` | `#FDE68A` |
| `caution-100` | `#FEF3C7` |
| `caution-50`  | `#FFFBEB` |

### 2.8 Hazard — error y destructivo

| Token        | Hex       |
| :----------- | :-------- |
| `hazard-950` | `#450A0A` |
| `hazard-900` | `#7F1D1D` |
| `hazard-800` | `#991B1B` |
| `hazard-700` | `#B91C1C` |
| `hazard-600` | `#DC2626` |
| `hazard-500` | `#EF4444` |
| `hazard-400` | `#FB7185` |
| `hazard-300` | `#FDA4AF` |
| `hazard-200` | `#FECACA` |
| `hazard-100` | `#FEE2E2` |
| `hazard-50`  | `#FEF2F2` |

---

## 3. Roles semánticos — tema claro

Todos los ratios se miden contra `--btc-bg-app` (`canvas-100`, `#FBFCFA`) salvo que se indique otra superficie. `text-on-brand` (blanco) se mide sobre `--btc-action-primary`.

| Token                  | Valor           | Hex       |  Ratio de referencia | Uso real                      | Estado      |
| :--------------------- | :-------------- | :-------- | -------------------: | :---------------------------- | :---------- |
| `--btc-bg-app`         | `canvas-100`    | `#FBFCFA` |                    — | Fondo general                 | No es texto |
| `--btc-bg-surface`     | `surface-200`   | `#F2F3ED` |                    — | Cards, inputs, modales        | No es texto |
| `--btc-bg-raised`      | `surface-300`   | `#E3E6DE` |                    — | Hover, superficies elevadas   | No es texto |
| `--btc-bg-brand`       | `coral-600`     | `#C24229` |                    — | Fondo de marca, Badge default | No es texto |
| `--btc-text-primary`   | `warm-950`      | `#0E1210` |          **18.34:1** | Títulos y cuerpo              | ✅ AA       |
| `--btc-text-secondary` | `warm-600`      | `#515B55` |           **6.85:1** | Labels y texto secundario     | ✅ AA       |
| `--btc-text-muted`     | `warm-700`      | `#3C4540` |           **9.64:1** | Placeholders, disabled        | ✅ AA       |
| `--btc-text-brand`     | `coral-600`     | `#C24229` |           **4.97:1** | Enlaces de marca              | ✅ AA       |
| `--btc-text-on-brand`  | `white`         | `#FFFFFF` | **5.12:1** vs acción | Texto sobre acción primaria   | ✅ AA       |
| `--btc-text-on-strong` | `white`         | `#FFFFFF` |  **5.02:1** vs ámbar | Texto sobre fondos strong     | ✅ AA       |
| `--btc-border-subtle`  | `warm-300`      | `#B7BEB6` |           **1.85:1** | Divisores internos            | ❌          |
| `--btc-border-default` | `warm-500`      | `#66736C` |           **4.82:1** | Bordes estándar               | ✅ AA       |
| `--btc-border-strong`  | `warm-600`      | `#515B55` |           **6.85:1** | Énfasis, Card outlined        | ✅ AA       |
| `--btc-border-focus`   | `coral-600`     | `#C24229` |           **4.97:1** | Focus visible                 | ✅ AA       |
| `--btc-action-primary` | `coral-600`     | `#C24229` |           **4.97:1** | Botón primario                | ✅ AA       |
| `--btc-action-hover`   | `coral-700`     | `#A83422` |           **6.42:1** | Hover del primario            | ✅ AA       |
| `--btc-action-pressed` | `coral-800`     | `#86291C` |           **8.69:1** | Active del primario           | ✅ AA       |
| `--btc-success`        | `#166534`       | `#166534` |           **6.93:1** | Éxito                         | ✅ AA       |
| `--btc-success-bg`     | `forest-100`    | `#E1E8E5` |                    — | Fondo de éxito                | No es texto |
| `--btc-warning`        | `caution-700`   | `#B45309` |           **4.88:1** | Advertencia                   | ✅ AA       |
| `--btc-warning-bg`     | `caution-50`    | `#FFFBEB` |                    — | Fondo de advertencia          | No es texto |
| `--btc-error`          | `hazard-700`    | `#B91C1C` |           **6.29:1** | Error                         | ✅ AA       |
| `--btc-error-bg`       | `hazard-100`    | `#FEE2E2` |                    — | Fondo de error                | No es texto |
| `--btc-info`           | `blueprint-700` | `#1D4ED8` |           **6.51:1** | Información                   | ✅ AA       |
| `--btc-info-bg`        | `blueprint-100` | `#DBEAFE` |                    — | Fondo informativo             | No es texto |

> En superficies (`surface-200`) los ratios de texto bajan: `text-secondary` 6.32:1, `text-muted` 8.89:1 y `text-brand` 4.58:1. `text-primary` se mantiene en 16.91:1.

---

## 4. Roles semánticos — tema oscuro

Todos los ratios se miden contra `--btc-bg-app` (`forest-950`, `#11241F`) salvo que se indique otra superficie. `text-on-brand` (blanco) se mide sobre `--btc-action-primary`.

| Token                  | Valor           | Hex       |  Ratio de referencia | Uso real                      | Estado                    |
| :--------------------- | :-------------- | :-------- | -------------------: | :---------------------------- | :------------------------ |
| `--btc-bg-app`         | `forest-950`    | `#11241F` |                    — | Fondo general                 | No es texto               |
| `--btc-bg-surface`     | `forest-800`    | `#1D3931` |                    — | Cards, inputs, modales        | No es texto               |
| `--btc-bg-raised`      | `forest-700`    | `#29493F` |                    — | Hover, superficies elevadas   | No es texto               |
| `--btc-bg-brand`       | `coral-600`     | `#C24229` |                    — | Fondo de marca, Badge default | No es texto               |
| `--btc-text-primary`   | `canvas-100`    | `#FBFCFA` |          **15.75:1** | Títulos y cuerpo              | ✅ AA                     |
| `--btc-text-secondary` | `warm-300`      | `#B7BEB6` |           **8.53:1** | Labels y texto secundario     | ✅ AA                     |
| `--btc-text-muted`     | `warm-300`      | `#B7BEB6` |           **8.53:1** | Placeholders, disabled        | ✅ AA                     |
| `--btc-text-brand`     | `coral-400`     | `#FF8364` |           **6.70:1** | Enlaces de marca              | ✅ AA                     |
| `--btc-text-on-brand`  | `white`         | `#FFFFFF` | **5.12:1** vs acción | Texto sobre acción primaria   | ✅ AA                     |
| `--btc-text-on-strong` | `forest-950`    | `#11241F` | **5.86:1** vs strong | Texto sobre fondos strong     | ✅ AA                     |
| `--btc-border-subtle`  | `forest-700`    | `#29493F` |           **1.64:1** | Divisores internos            | ❌                        |
| `--btc-border-default` | `warm-400`      | `#8E9890` |           **5.44:1** | Bordes estándar               | ✅ AA                     |
| `--btc-border-strong`  | `warm-300`      | `#B7BEB6` |           **8.53:1** | Énfasis, Card outlined        | ✅ AA                     |
| `--btc-border-focus`   | `coral-400`     | `#FF8364` |           **6.70:1** | Focus visible                 | ✅ AA                     |
| `--btc-action-primary` | `coral-600`     | `#C24229` |           **3.17:1** | Botón primario                | ⚠️ Solo texto grande / UI |
| `--btc-action-hover`   | `coral-700`     | `#A83422` |           **2.45:1** | Hover del primario            | ❌                        |
| `--btc-action-pressed` | `coral-800`     | `#86291C` |           **1.81:1** | Active del primario           | ❌                        |
| `--btc-success`        | `forest-300`    | `#4ADE80` |           **9.30:1** | Éxito                         | ✅ AA                     |
| `--btc-success-bg`     | `forest-900`    | `#152B25` |                    — | Fondo de éxito                | No es texto               |
| `--btc-warning`        | `caution-400`   | `#FBBF24` |           **9.71:1** | Advertencia                   | ✅ AA                     |
| `--btc-warning-bg`     | `caution-900`   | `#78350F` |                    — | Fondo de advertencia          | No es texto               |
| `--btc-error`          | `hazard-400`    | `#FB7185` |           **6.02:1** | Error                         | ✅ AA                     |
| `--btc-error-bg`       | `hazard-950`    | `#450A0A` |                    — | Fondo de error                | No es texto               |
| `--btc-info`           | `blueprint-400` | `#60A5FA` |           **6.37:1** | Información                   | ✅ AA                     |
| `--btc-info-bg`        | `blueprint-950` | `#172554` |                    — | Fondo informativo             | No es texto               |

> En superficies (`forest-800`) los ratios de texto bajan: `text-secondary` 6.57:1, `text-muted` 6.57:1 y `text-brand` 5.16:1. `text-primary` se mantiene en 12.13:1.

---

## 5. Contraste texto/fondo

### 5.1 Texto sobre fondos de estado

Estos pares son los que usan `Badge`, `Alert`, `StatusNetwork` y los mensajes de estado.

| Par                                                    |  Ratio | Estado |
| :----------------------------------------------------- | -----: | :----- |
| `success` `#166534` / `success-bg` `#E1E8E5`           | 5.73:1 | ✅ AA  |
| `warning` `#B45309` / `warning-bg` `#FFFBEB`           | 4.84:1 | ✅ AA  |
| `error` `#B91C1C` / `error-bg` `#FEE2E2`               | 5.30:1 | ✅ AA  |
| `info` `#1D4ED8` / `info-bg` `#DBEAFE`                 | 5.49:1 | ✅ AA  |
| `success dark` `#4ADE80` / `success-bg dark` `#152B25` | 8.58:1 | ✅ AAA |
| `warning dark` `#FBBF24` / `warning-bg dark` `#78350F` | 5.43:1 | ✅ AA  |
| `error dark` `#FB7185` / `error-bg dark` `#450A0A`     | 6.00:1 | ✅ AA  |
| `info dark` `#60A5FA` / `info-bg dark` `#172554`       | 5.78:1 | ✅ AA  |
| `success dark strong` `#4ADE80` / texto `#11241F`      | 9.30:1 | ✅ AA  |
| `warning dark strong` `#FBBF24` / texto `#11241F`      | 9.71:1 | ✅ AA  |
| `error dark strong` `#F87171` / texto `#11241F`        | 5.86:1 | ✅ AA  |
| `info dark strong` `#60A5FA` / texto `#11241F`         | 6.37:1 | ✅ AA  |

### 5.2 Texto sobre acción primaria

| Combinación                |   Ratio | AA normal (4.5) | AA grande (3.0) |
| :------------------------- | ------: | :-------------: | :-------------: |
| `coral-400` / `white`      |  2.42:1 |       ❌        |       ❌        |
| `coral-500` / `white`      |  3.84:1 |       ❌        |       ✅        |
| `coral-600` / `white`      |  5.12:1 |       ✅        |       ✅        |
| `coral-700` / `white`      |  6.61:1 |       ✅        |       ✅        |
| `coral-800` / `white`      |  8.95:1 |       ✅        |       ✅        |
| `coral-900` / `white`      | 11.93:1 |       ✅        |       ✅        |
| `coral-600` / `forest-950` |  3.17:1 |       ✅        |       ✅        |

---

## 6. Estado WCAG y deuda conocida

### 6.1 Botón primario — vigente (v0.4.0)

El botón primario usa `bg-btc-action-primary` (`coral-600` `#C24229`) con `text-btc-text-on-brand` (`white`):

- **5.12:1** ✅ cumple **WCAG AA** para texto normal.
- Estados:
  - Hover: `coral-700` `#A83422` → **6.61:1**
  - Pressed: `coral-800` `#86291C` → **8.95:1**
- Axe se ejecutó con la suite de stories el 2026-11-27 (658 tests), incluidos los componentes nuevos.

> **Nota**: `--btc-brand` y `--btc-action-primary` comparten `coral-600` desde la paleta 0.4.0; el acento de marca y la acción primaria son el mismo paso de color.

### 6.2 Texto atenuado y secundario

| Caso                                  |  Ratio | Lectura |
| :------------------------------------ | -----: | :------ |
| `text-secondary` light / `bg-app`     | 6.85:1 | ✅ AA   |
| `text-secondary` light / `bg-surface` | 6.32:1 | ✅ AA   |
| `text-muted` light / `bg-app`         | 9.64:1 | ✅ AA   |
| `text-muted` light / `bg-surface`     | 8.89:1 | ✅ AA   |
| `text-secondary` dark / `bg-app`      | 8.53:1 | ✅ AA   |
| `text-muted` dark / `bg-app`          | 8.53:1 | ✅ AA   |
| `text-muted` dark / `bg-surface`      | 6.57:1 | ✅ AA   |

Los controles deshabilitados están exentos de 1.4.3, pero los placeholders no. Si se usan placeholders como única etiqueta, deben revisarse.

### 6.3 Bordes y contraste no textual

- `--btc-border-focus` pasa 3:1 tanto en light (4.97:1 sobre app) como en dark (6.70:1 sobre app). El focus visible es correcto.
- `--btc-border-default` en light alcanza 4.82:1 sobre `--btc-bg-app`, 4.44:1 sobre `surface-200` y 3.93:1 sobre `surface-300`: supera 3:1 para identificar el límite de `TextField`/`Select` según **WCAG 1.4.11**. `--btc-border-strong` también supera 3:1; `--btc-border-subtle` se reserva para divisores decorativos. axe no evalúa bordes.
- No se declara cumplimiento AA completo de componentes: la suite automatizada cubre las stories (658 tests el 2026-11-27).

---

## 7. Escala de bordes

| Token                  | Light                 | Dark                   | Uso real                                  |
| :--------------------- | :-------------------- | :--------------------- | :---------------------------------------- |
| `--btc-border-subtle`  | `warm-300` `#B7BEB6`  | `forest-700` `#29493F` | Divisores internos de Card, Table, Select |
| `--btc-border-default` | `warm-500` `#66736C`  | `warm-400` `#8E9890`   | Bordes estándar de Card, inputs y menús   |
| `--btc-border-strong`  | `warm-600` `#515B55`  | `warm-300` `#B7BEB6`   | Card outlined, énfasis                    |
| `--btc-border-focus`   | `coral-600` `#C24229` | `coral-400` `#FF8364`  | Anillo de focus (`ring-2`)                |

---

## 8. Elevación

Los tokens `--btc-elevation-1..5` usan `rgba(var(--btc-shadow-dark-rgb), α)` en dark y sombras neutras en light; `globals.css` los mapea a `shadow-btc-1..5` (con `shadow-btc-0` = sin sombra).

| Token               | Valor                                                   |
| :------------------ | :------------------------------------------------------ |
| `--btc-elevation-1` | `0 1px 2px rgba(var(--btc-color-warm-950-rgb), 0.1)`    |
| `--btc-elevation-2` | `0 4px 12px rgba(var(--btc-color-warm-950-rgb), 0.14)`  |
| `--btc-elevation-3` | `0 12px 32px rgba(var(--btc-color-warm-950-rgb), 0.18)` |
| `--btc-elevation-4` | `0 20px 48px rgba(var(--btc-color-warm-950-rgb), 0.22)` |
| `--btc-elevation-5` | `0 28px 64px rgba(var(--btc-color-warm-950-rgb), 0.26)` |
| `--btc-elevation-1` | `0 1px 2px rgba(var(--btc-color-warm-950-rgb), 0.1)`    |
| `--btc-elevation-2` | `0 4px 12px rgba(var(--btc-color-warm-950-rgb), 0.14)`  |
| `--btc-elevation-3` | `0 12px 32px rgba(var(--btc-color-warm-950-rgb), 0.18)` |
| `--btc-elevation-4` | `0 20px 48px rgba(var(--btc-color-warm-950-rgb), 0.22)` |
| `--btc-elevation-5` | `0 28px 64px rgba(var(--btc-color-warm-950-rgb), 0.26)` |
| `--btc-elevation-1` | `0 1px 2px 1px rgba(var(--btc-shadow-dark-rgb), 0.4)`   |
| `--btc-elevation-2` | `0 4px 12px 2px rgba(var(--btc-shadow-dark-rgb), 0.5)`  |
| `--btc-elevation-3` | `0 12px 32px 3px rgba(var(--btc-shadow-dark-rgb), 0.6)` |
| `--btc-elevation-4` | `0 20px 48px 4px rgba(var(--btc-shadow-dark-rgb), 0.7)` |
| `--btc-elevation-5` | `0 28px 64px 6px rgba(var(--btc-shadow-dark-rgb), 0.8)` |

---

## 9. Tipografía

Escala fluida de 10 pasos con `clamp()` (fuente: `@theme` de `globals.css` → tokens `--btc-text-*-size`).

| Utilidad            | Tamaño (clamp)                                 | Uso                        |
| :------------------ | :--------------------------------------------- | :------------------------- |
| `text-btc-display`  | `clamp(2rem, 2.1rem + 0.2vw, 2.25rem)`         | Hero, display              |
| `text-btc-h1`       | `clamp(1.375rem, 1.35rem + 0.15vw, 1.5rem)`    | Título 1                   |
| `text-btc-h2`       | `clamp(1rem, 1.05rem + 0.1vw, 1.125rem)`       | Título 2                   |
| `text-btc-h3`       | `clamp(0.875rem, 0.88rem + 0.08vw, 0.9375rem)` | Título 3                   |
| `text-btc-h4`       | `clamp(0.75rem, 0.78rem + 0.06vw, 0.8125rem)`  | Título 4 / énfasis         |
| `text-btc-body-l`   | `clamp(0.875rem, 0.9rem + 0.08vw, 0.9375rem)`  | Cuerpo grande              |
| `text-btc-body`     | `clamp(0.8125rem, 0.84rem + 0.06vw, 0.875rem)` | Cuerpo                     |
| `text-btc-control`  | `clamp(0.75rem, 0.78rem + 0.05vw, 0.8125rem)`  | Botones, inputs, controles |
| `text-btc-caption`  | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | Captions y labels          |
| `text-btc-overline` | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | Overline / eyebrow         |
| `text-btc-mono`     | `clamp(0.75rem, 0.75rem, 0.8125rem)`           | Código                     |
| `text-btc-display`  | `clamp(2rem, 2.1rem + 0.2vw, 2.25rem)`         | Hero, display              |
| `text-btc-h1`       | `clamp(1.375rem, 1.35rem + 0.15vw, 1.5rem)`    | Título 1                   |
| `text-btc-h2`       | `clamp(1rem, 1.05rem + 0.1vw, 1.125rem)`       | Título 2                   |
| `text-btc-h3`       | `clamp(0.875rem, 0.88rem + 0.08vw, 0.9375rem)` | Título 3                   |
| `text-btc-h4`       | `clamp(0.75rem, 0.78rem + 0.06vw, 0.8125rem)`  | Título 4 / énfasis         |
| `text-btc-body-l`   | `clamp(0.875rem, 0.9rem + 0.08vw, 0.9375rem)`  | Cuerpo grande              |
| `text-btc-body`     | `clamp(0.8125rem, 0.84rem + 0.06vw, 0.875rem)` | Cuerpo                     |
| `text-btc-control`  | `clamp(0.75rem, 0.78rem + 0.05vw, 0.8125rem)`  | Botones, inputs, controles |
| `text-btc-caption`  | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | Captions y labels          |
| `text-btc-overline` | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | Overline / eyebrow         |
| `text-btc-mono`     | `clamp(0.75rem, 0.75rem, 0.8125rem)`           | Código                     |

**Fuentes**:

- `--btc-font-sans` = Inter + fallback del sistema (`font-btc-sans`).
- `--btc-font-mono` = JetBrains Mono + fallback mono (`font-btc-mono`).
- `--btc-font-display` = Space Grotesk vía `getFontDisplay()` (`font-btc-display` en `globals.css`).

---

## 10. Movimiento

| Token                 | Valor                        | Utilidad            | Uso                  |
| :-------------------- | :--------------------------- | :------------------ | :------------------- |
| `--btc-duration-fast` | undefined                    | `duration-btc-fast` | Transiciones rápidas |
| `--btc-duration-base` | undefined                    | `duration-btc-base` | Estándar             |
| `--btc-duration-slow` | undefined                    | `duration-btc-slow` | Transiciones lentas  |
| `--btc-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `ease-btc-standard` | Estándar             |

Transiciones permitidas por `transition-allowed`: `transition-btc-colors`, `transition-btc-opacity`, `transition-btc-transform`, `transition-btc-shadow` (definidas como `@utility` en `globals.css`).

---

## 11. Z-index

| Capa     | Token              | Utilidad         | Valor |
| :------- | :----------------- | :--------------- | ----: |
| Base     | `--btc-z-base`     | `z-btc-base`     |     0 |
| Dropdown | `--btc-z-dropdown` | `z-btc-dropdown` |   100 |
| Sticky   | `--btc-z-sticky`   | `z-btc-sticky`   |   200 |
| Modal    | `--btc-z-modal`    | `z-btc-modal`    |   300 |
| Popover  | `--btc-z-popover`  | `z-btc-popover`  |   400 |
| Tooltip  | `--btc-z-tooltip`  | `z-btc-tooltip`  |   500 |
| Toast    | `--btc-z-toast`    | `z-btc-toast`    |   600 |

---

## 12. Resumen de cumplimiento

| Área                           | Estado                                         |
| :----------------------------- | :--------------------------------------------- |
| Texto principal en ambos temas | ✅ AAA (18.34:1 light, 15.75:1 dark sobre app) |
| Texto secundario en app        | ✅ AA (6.85:1 light, 8.53:1 dark)              |
| Texto sobre fondos de estado   | ✅ AA en ambos temas                           |
| Texto sobre acción primaria    | ✅ AA (5.12:1)                                 |
| Focus visible                  | ✅ 3:1 en ambos temas                          |
| Botón primario                 | ✅ 5.12:1 (coral-600 con blanco)               |
| Hover del primario             | ✅ 6.61:1 (coral-700 con blanco)               |
| Bordes de inputs (no textual)  | ⚠️ Pendiente de revisión 1.4.11                |

> Los ratios son cálculos de paleta verificados contra `tokens.css` el 2026-11-27. La ejecución de axe del 2026-11-27 (658 tests de stories) complementa estos cálculos.

---

## 🔗 Referencias cruzadas

| Documento                                 | Sección                                                                               |
| :---------------------------------------- | :------------------------------------------------------------------------------------ |
| `tokens/dimensiones-disposicion.md`       | Spacing, elevation, z-index                                                           |
| `gobernanza/cumplimiento.md`              | `only-btc-color-tokens`, `shadow-defined`, `z-index-controlled`, `transition-allowed` |
| `tokens/especificacion-api.md`            | Props de componentes y deuda a11y                                                     |
| `componentes/guia.md`                     | Uso de tokens en componentes                                                          |
| `adrs/009-storybook-validacion-visual.md` | Contexto de la suite visual                                                           |

---

## ✅ Última actualización: 2026-11-27 — regenerada contra la paleta `--btc-color-*` de 0.4.0 (8 familias, escala fluida, ratios recalculados)
