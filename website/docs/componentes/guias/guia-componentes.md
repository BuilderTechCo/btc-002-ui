---
title: 'Guía de Creación de Componentes — @buildertechco/ui v1.0.0'
sidebar_label: 'Guía de Creación de Componentes — @buildertechco/ui v1.0.0'
---

# Guía de Creación de Componentes — @buildertechco/ui v1.0.0

> **Versión:** 1.0.0-draft | **Fecha:** 2026-11-25 | **Estado:** Canónico
> Esta guía define la estructura obligatoria, convenciones y responsabilidades por archivo para cada componente del Design System.

---

## 1. Estructura de Carpetas Obligatoria

```
src/components/<nombre-componente>/
├── index.ts                    # Barrel export público
├── <nombre-componente>.tsx     # Componente principal (lógica + JSX)
├── <nombre-componente>.types.ts    # Types e interfaces TypeScript
├── <nombre-componente>.styles.ts   # Estilos / utilidades CSS-in-JS (opcional)
├── <nombre-componente>.test.tsx    # Tests unitarios + integración
├── <nombre-componente>.stories.tsx # Storybook: stories, controles, decoradores
└── README.md                   # Documentación de uso (opcional, solo si complejo)
```

### Regla de Oro

**Un componente = una carpeta = un barrel export.** No hay archivos sueltos en `src/components/`.

---

## 2. Responsabilidades por Archivo

### `index.ts` — Barrel Export Público

```ts
// ÚNICA responsabilidad: re-exportar la API pública
export { NombreComponente } from './nombre-componente';
export type { NombreComponenteProps } from './nombre-componente.types';

// Sub-componentes compuestos (si aplica)
export { NombreComponenteSub } from './nombre-componente';
export type { NombreComponenteSubProps } from './nombre-componente.types';
```

**Reglas:**

- Solo `export` — **nunca lógica, nunca tipos definidos aquí**
- Un componente compound usa `Object.assign` en el archivo principal, no aquí
- El nombre del export debe coincidir con el nombre de la carpeta (PascalCase)

---

### `<nombre-componente>.types.ts` — Contrato TypeScript

```ts
import type {
  HTMLAttributes,
  ForwardRefExoticComponent,
  RefAttributes,
} from 'react';

// 1. Props base (extiende elemento nativo cuando aplica)
export interface NombreComponenteBaseProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'onChange' | 'size'
> {
  // Props específicas del componente
  tone?: 'brand' | 'neutral' | 'danger' | 'info' | 'success';
  emphasis?: 'strong' | 'outline' | 'quiet' | 'raised';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  iconStart?: string; // Nombre de icono Lucide (string, no ReactNode)
  iconEnd?: string;
  disabled?: boolean;
  loading?: boolean;
  // Callbacks con sufijo estándar
  onChange?: (value: string) => void;
  onDismiss?: () => void;
}

// 2. Props completas (para forwardRef)
export interface NombreComponenteProps extends NombreComponenteBaseProps {
  ref?: ForwardRefExoticComponent<RefAttributes<HTMLButtonElement>>;
}

// 3. Sub-componentes (si compound)
export interface NombreComponenteHeaderProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  children: React.ReactNode;
  action?: React.ReactNode;
}

// 4. Tipos de configuración / variantes (si complejos)
export type NombreComponenteVariant = 'default' | 'compact';
export type NombreComponentePlacement = 'start' | 'center' | 'end';
```

**Reglas:**

- **Tipos primero** — Define la API antes de escribir el componente
- Extiende elementos nativos con `Omit` para sobrescribir (`onChange`, `size`, `color`, etc.)
- **Nunca `any`** — TypeScript estricto obligatorio
- Props de icono: `string` (nombre Lucide), no `ReactNode`
- Callbacks: sufijo `on<Evento>` + `*Label` para accesibilidad (`dismissLabel`, `removeLabel`)
- Props booleanas positivas: `disabled`, `loading`, `invalid`, `dismissible` (no `enabled`, `notLoading`)

---

### `<nombre-componente>.tsx` — Implementación Principal

```tsx
import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type {
  NombreComponenteProps,
  NombreComponenteHeaderProps,
} from './nombre-componente.types';
import { nombreComponenteStyles } from './nombre-componente.styles';

// 1. Componente base con forwardRef
const NombreComponente = forwardRef<HTMLButtonElement, NombreComponenteProps>(
  (
    {
      tone = 'brand',
      emphasis = 'strong',
      size = 'md',
      iconStart,
      iconEnd,
      disabled,
      loading,
      children,
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    // Lógica de clases (solo utilidades btc-*)
    const baseClasses = nombreComponenteStyles.base;
    const toneClasses = nombreComponenteStyles.tone[tone];
    const emphasisClasses = nombreComponenteStyles.emphasis[emphasis];
    const sizeClasses = nombreComponenteStyles.size[size];
    const stateClasses = nombreComponenteStyles.state({ disabled, loading });

    return (
      <button
        ref={ref}
        type='button'
        className={clsx(
          baseClasses,
          toneClasses,
          emphasisClasses,
          sizeClasses,
          stateClasses,
          className,
        )}
        disabled={disabled || loading}
        aria-busy={loading}
        aria-disabled={disabled}
        onClick={onClick}
        {...props}
      >
        {loading ? (
          <Icon name='loader-2' category='system' size={size} aria-hidden />
        ) : iconStart ? (
          <Icon name={iconStart} category='ui' size={size} aria-hidden />
        ) : null}
        <span className='flex-1 text-center'>{children}</span>
        {iconEnd && !loading && (
          <Icon name={iconEnd} category='ui' size={size} aria-hidden />
        )}
      </button>
    );
  },
);

NombreComponente.displayName = 'NombreComponente';

// 2. Sub-componentes compuestos (Object.assign)
const Header = forwardRef<HTMLDivElement, NombreComponenteHeaderProps>(
  ({ children, action, className, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(nombreComponenteStyles.header, className)}
      {...props}
    >
      <div className='flex-1'>{children}</div>
      {action && <div className='flex-shrink-0'>{action}</div>}
    </div>
  ),
);
Header.displayName = 'NombreComponente.Header';

NombreComponente.Header = Header;

// 3. Export default
export default NombreComponente;
```

**Reglas:**

- **`forwardRef` obligatorio** en componente raíz y sub-componentes
- `displayName` siempre — debugging y Storybook
- **Solo utilidades `btc-*`** — `spacing-scale`, `radius-defined`, `shadow-defined`, `only-btc-utilities`
- **Iconos vía `Icon` wrapper** — `name`, `category`, `size`, `aria-label`, `decorative`
- **Clases computadas en `.styles.ts`** — no inline, no `clsx` complejos en el JSX
- **Accesibilidad nativa** — `aria-busy`, `aria-disabled`, `aria-label`, `role` cuando aplique
- **Compound components** vía `Object.assign` (Card, Dialog, DropdownMenu patrón)

---

### `<nombre-componente>.styles.ts` — Estilos / Tokens CSS

```ts
// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Sin lógica de negocio, sin condicionales complejos, solo lookup tables

export const nombreComponenteStyles = {
  // Base: clases que SIEMPRE aplican
  base: 'inline-flex items-center justify-center font-btc-sans font-medium transition-colors duration-btc-base ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-focus focus-visible:ring-offset-2 focus-visible:ring-offset-btc-bg-app',

  // Tone: variante de color/propósito
  tone: {
    brand:
      'bg-btc-action-primary text-btc-text-on-brand border-btc-action-primary hover:bg-btc-action-hover active:bg-btc-action-pressed',
    neutral:
      'bg-btc-bg-raised text-btc-text-primary border-btc-border-default hover:bg-btc-bg-surface',
    danger:
      'bg-btc-error text-white border-btc-error hover:bg-btc-error/90 active:bg-btc-error/80',
    info: 'bg-btc-info text-white border-btc-info hover:bg-btc-info/90 active:bg-btc-info/80',
    success:
      'bg-btc-success text-white border-btc-success hover:bg-btc-success/90 active:bg-btc-success/80',
  },

  // Emphasis: peso visual
  emphasis: {
    strong: '', // Base ya es strong
    outline: 'bg-transparent border-2',
    quiet: 'bg-transparent border-none hover:bg-btc-bg-raised',
    raised: 'shadow-btc-2', // Elevación sin borde
  },

  // Size: altura + padding + tipografía
  size: {
    xs: 'h-btc-btn-xs px-btc-btn-xs text-btc-btn-text-xs gap-btc-1',
    sm: 'h-btc-btn-sm px-btc-btn-sm text-btc-btn-text-sm gap-btc-1',
    md: 'h-btc-btn-md px-btc-btn-md text-btc-btn-text-md gap-btc-2',
    lg: 'h-btc-btn-lg px-btc-btn-lg text-btc-btn-text-lg gap-btc-2',
    xl: 'h-btc-btn-xl px-btc-btn-xl text-btc-btn-text-lg gap-btc-3',
  },

  // State: modificadores de estado
  state: ({ disabled, loading }: { disabled?: boolean; loading?: boolean }) =>
    clsx(
      disabled && 'opacity-50 pointer-events-none cursor-not-allowed',
      loading && 'cursor-wait',
    ),

  // Sub-componentes
  header:
    'flex items-center justify-between px-btc-4 py-btc-3 border-b border-btc-border-subtle',
  content: 'p-btc-4',
  footer:
    'flex items-center justify-end gap-btc-2 px-btc-4 py-btc-3 border-t border-btc-border-subtle',
} as const;
```

**Reglas:**

- **Const `as const`** — Inference de tipos literal, autocomplete en componente
- **Solo strings de clases** — Sin lógica, sin `if/else`, solo lookup
- **Tokens `btc-*` exclusivamente** — `check:design` valida: `spacing-scale`, `radius-defined`, `shadow-defined`, `font-system`, `duration-standard`, `ease-standard`, `transition-allowed`, `only-btc-color-tokens`, `only-btc-utilities`
- **Transiciones permitidas** — `transition-colors`, `transition-opacity`, `transition-transform`, `transition-shadow` (nunca `transition-all`)
- **Responsive** — Mobile-first, breakpoints Tailwind estándar (`sm:`, `md:`, `lg:`)

---

### `<nombre-componente>.test.tsx` — Tests Unitarios + Integración

```tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NombreComponente from './nombre-componente';
import type { NombreComponenteProps } from './nombre-componente.types';

describe('NombreComponente', () => {
  // 1. Render básico
  it('renderiza con props por defecto', () => {
    render(<NombreComponente>Botón</NombreComponente>);
    const button = screen.getByRole('button', { name: /botón/i });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  // 2. Variantes de tone
  describe.each(['brand', 'neutral', 'danger', 'info', 'success'] as const)(
    'tone=%s',
    (tone) => {
      it('aplica clases correctas', () => {
        render(<NombreComponente tone={tone}>Botón</NombreComponente>);
        expect(screen.getByRole('button')).toHaveClass(
          expect.stringContaining(
            `bg-btc-action-${tone === 'brand' ? 'primary' : tone}`,
          ),
        );
      });
    },
  );

  // 3. Variantes de emphasis
  describe.each(['strong', 'outline', 'quiet', 'raised'] as const)(
    'emphasis=%s',
    (emphasis) => {
      it('aplica clases correctas', () => {
        render(<NombreComponente emphasis={emphasis}>Botón</NombreComponente>);
        const button = screen.getByRole('button');
        if (emphasis === 'outline') expect(button).toHaveClass('border-2');
        if (emphasis === 'quiet') expect(button).toHaveClass('bg-transparent');
        if (emphasis === 'raised') expect(button).toHaveClass('shadow-btc-2');
      });
    },
  );

  // 4. Estados
  it('deshabilitado: no dispara onClick', async () => {
    const onClick = vi.fn();
    render(
      <NombreComponente disabled onClick={onClick}>
        Botón
      </NombreComponente>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('loading: muestra spinner y aria-busy', () => {
    render(<NombreComponente loading>Botón</NombreComponente>);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByLabelText(/cargando/i)).toBeInTheDocument();
  });

  // 5. Iconos
  it('iconStart: renderiza icono al inicio', () => {
    render(<NombreComponente iconStart='plus'>Botón</NombreComponente>);
    expect(screen.getByLabelText(/añadir/i)).toBeInTheDocument();
  });

  // 6. ForwardRef
  it('forwardRef: expone ref al DOM', () => {
    const ref = vi.fn();
    render(<NombreComponente ref={ref}>Botón</NombreComponente>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  // 7. Accesibilidad (axe-core opcional en integration)
  it('no tiene violaciones axe', async () => {
    const { container } = render(<NombreComponente>Botón</NombreComponente>);
    // await expect(container).toHaveNoViolations(); // si @axe-core/react configurado
  });
});
```

**Reglas:**

- **Cobertura mínima:** Render, cada prop de variante, estados (disabled/loading), iconos, forwardRef, accesibilidad
- **Vitest + Testing Library** — `describe.each` para matrices de variantes
- **userEvent** para interacciones reales (click, keyboard)
- **No testear implementación** — Solo comportamiento observable (clases, atributos ARIA, callbacks)
- **Unit (Node)** para lógica pura; **Integration (jsdom)** para componentes con DOM

---

### `<nombre-componente>.stories.tsx` — Storybook

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import NombreComponente from './nombre-componente';
import type { NombreComponenteProps } from './nombre-componente.types';

const meta: Meta<NombreComponenteProps> = {
  title: 'Componentes/NombreComponente',
  component: NombreComponente,
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: ['brand', 'neutral', 'danger', 'info', 'success'],
      description: 'Propósito semántico del botón',
      table: { category: 'Apariencia', defaultValue: { summary: 'brand' } },
    },
    emphasis: {
      control: 'select',
      options: ['strong', 'outline', 'quiet', 'raised'],
      description: 'Peso visual',
      table: { category: 'Apariencia', defaultValue: { summary: 'strong' } },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    iconStart: {
      control: 'text',
      description: 'Nombre icono Lucide (ej: "plus")',
      table: { category: 'Iconos' },
    },
    iconEnd: {
      control: 'text',
      description: 'Nombre icono Lucide (ej: "chevron-right")',
      table: { category: 'Iconos' },
    },
    disabled: { control: 'boolean', table: { category: 'Estado' } },
    loading: { control: 'boolean', table: { category: 'Estado' } },
    onClick: { action: 'click', table: { category: 'Eventos' } },
  },
  decorators: [
    (Story) => (
      <div className='p-btc-4' data-theme='light'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<NombreComponenteProps>;

// --- Stories Básicas ---
export const Default: Story = {
  args: { children: 'Botón principal' },
};

export const ToneBrand: Story = {
  args: { tone: 'brand', children: 'Marca' },
};
export const ToneNeutral: Story = {
  args: { tone: 'neutral', children: 'Neutral' },
};
export const ToneDanger: Story = {
  args: { tone: 'danger', children: 'Peligro' },
};
export const ToneInfo: Story = {
  args: { tone: 'info', children: 'Info' },
};
export const ToneSuccess: Story = {
  args: { tone: 'success', children: 'Éxito' },
};

export const EmphasisStrong: Story = {
  args: { emphasis: 'strong', children: 'Fuerte (default)' },
};
export const EmphasisOutline: Story = {
  args: { emphasis: 'outline', children: 'Outline' },
};
export const EmphasisQuiet: Story = {
  args: { emphasis: 'quiet', children: 'Quiet' },
};
export const EmphasisRaised: Story = {
  args: { emphasis: 'raised', children: 'Raised (sombra)' },
};

export const SizeXs: Story = { args: { size: 'xs', children: 'Extra Small' } };
export const SizeSm: Story = { args: { size: 'sm', children: 'Small' } };
export const SizeMd: Story = {
  args: { size: 'md', children: 'Medium (default)' },
};
export const SizeLg: Story = { args: { size: 'lg', children: 'Large' } };
export const SizeXl: Story = { args: { size: 'xl', children: 'Extra Large' } };

// --- Stories de Estado ---
export const Disabled: Story = {
  args: { disabled: true, children: 'Deshabilitado' },
};
export const Loading: Story = {
  args: { loading: true, children: 'Cargando' },
};

// --- Stories con Iconos ---
export const WithIconStart: Story = {
  args: { iconStart: 'plus', children: 'Con icono inicio' },
};
export const WithIconEnd: Story = {
  args: { iconEnd: 'chevron-right', children: 'Con icono fin' },
};
export const WithBothIcons: Story = {
  args: { iconStart: 'user', iconEnd: 'chevron-down', children: 'Usuario' },
};

// --- Combinaciones Comunes (Matrix) ---
export const AllTonesStrong: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {(['brand', 'neutral', 'danger', 'info', 'success'] as const).map(
        (tone) => (
          <NombreComponente key={tone} tone={tone} emphasis='strong'>
            {tone}
          </NombreComponente>
        ),
      )}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex items-end gap-btc-3'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <NombreComponente key={size} size={size}>
          {size}
        </NombreComponente>
      ))}
    </div>
  ),
};

// --- Dark Mode ---
export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-bg-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {(['brand', 'neutral', 'danger', 'info', 'success'] as const).map(
        (tone) => (
          <NombreComponente key={tone} tone={tone} emphasis='strong'>
            {tone}
          </NombreComponente>
        ),
      )}
    </div>
  ),
};

// --- Playground (controles interactivos) ---
export const Playground: Story = {
  args: { children: 'Botón', tone: 'brand', emphasis: 'strong', size: 'md' },
};
```

**Reglas:**

- **Una story por variante** + matrix stories + playground
- `argTypes` con `control`, `options`, `description`, `table.category`
- `tags: ['autodocs']` para documentación automática
- **Decoradores** para light/dark mode (`data-theme` en wrapper)
- **Nombres de story en PascalCase** — `ToneBrand`, `SizeMd`, `WithIconStart`
- **Controles interactivos** en `Playground` para exploración manual
- **Accesibilidad** — `@storybook/addon-a11y` corre automáticamente

---

## 3. Convenciones de Nombrado

| Elemento             | Convención                  | Ejemplo                      |
| -------------------- | --------------------------- | ---------------------------- |
| Carpeta              | kebab-case                  | `button-group`, `text-field` |
| Componente principal | PascalCase                  | `ButtonGroup`, `TextField`   |
| Archivo principal    | kebab-case + `.tsx`         | `button-group.tsx`           |
| Types                | kebab-case + `.types.ts`    | `button-group.types.ts`      |
| Styles               | kebab-case + `.styles.ts`   | `button-group.styles.ts`     |
| Test                 | kebab-case + `.test.tsx`    | `button-group.test.tsx`      |
| Stories              | kebab-case + `.stories.tsx` | `button-group.stories.tsx`   |
| Props interface      | PascalCase + `Props`        | `ButtonGroupProps`           |
| Sub-componente       | PascalCase                  | `ButtonGroup.Item`           |
| Export barrel        | PascalCase                  | `export { ButtonGroup }`     |

---

## 4. Checklist de Validación (Pre-commit)

Antes de considerar un componente "listo", verificar:

### Estructura

- [ ] Carpeta en `src/components/<nombre>/` con 6 archivos mínimos
- [ ] `index.ts` solo re-exporta, sin lógica
- [ ] `types.ts` define `Props` + sub-componentes + variantes
- [ ] `styles.ts` solo lookup tables `as const`, solo utilidades `btc-*`
- [ ] `tsx` usa `forwardRef`, `displayName`, `clsx`, `Icon` wrapper
- [ ] `test.tsx` cubre: render, variantes, estados, iconos, ref, a11y
- [ ] `stories.tsx` tiene: todas las variantes, matrix, playground, dark mode

### API / Contrato

- [ ] Props extienden elemento nativo con `Omit` correcto
- [ ] Vocabulario canónico: `tone`, `emphasis`, `size`, `iconStart`/`iconEnd`, `dismissible`/`onDismiss`/`dismissLabel`, `invalid`, `*Label`
- [ ] Sin `variant` legacy — usar `tone` + `emphasis`
- [ ] Sin `elevated` legacy — usar `raised` (en emphasis)
- [ ] Sin `leftIcon`/`rightIcon` legacy — usar `iconStart`/`iconEnd`
- [ ] Tamaños: `xs` `sm` `md` `lg` `xl` (5 valores)
- [ ] Callbacks: `on<Evento>` + `*Label` para accesibilidad

### Calidad (Gates)

- [ ] `pnpm check:design` — 0 violaciones (12 reglas + guardarraíl)
- [ ] `pnpm typecheck` — 0 errores TypeScript
- [ ] `pnpm lint:src` — 0 warnings/errors
- [ ] `pnpm test` — Unit + Integration pasan
- [ ] `pnpm test:storybook` — Stories sin errores en Chromium
- [ ] `pnpm test:visual` — Sin regresiones visuales (Playwright)

### Documentación

- [ ] `CHANGELOG.md` actualizado (si breaking change)
- [ ] `docs/tokens/especificacion-api.md` actualizado (props nuevas)
- [ ] `docs/componentes/guia.md` actualizado (ejemplos de uso)
- [ ] Storybook autodocs genera tabla de props correcta

---

## 5. Ejemplo Completo: Button (Referencia)

```
src/components/button/
├── index.ts                    # export { Button } from './button'
├── button.tsx                  # forwardRef + Object.assign(Button, { Group: ButtonGroup })
├── button.types.ts             # ButtonProps, ButtonGroupProps, ButtonTone, ButtonEmphasis...
├── button.styles.ts            # buttonStyles: base, tone, emphasis, size, state
├── button.test.tsx             # 47 tests: render, 5 tones × 4 emphasis × 5 sizes, states, icons, ref, a11y
└── button.stories.tsx          # 23 stories: Default, 5 tones, 4 emphasis, 5 sizes, states, icons, matrix, dark, playground
```

---

## 6. Anti-Patrones (Prohibidos)

| Anti-Patrón                                      | Correcto                                          |
| ------------------------------------------------ | ------------------------------------------------- |
| Lógica en `index.ts`                             | Solo `export`                                     |
| Tipos definidos en `.tsx`                        | En `.types.ts`                                    |
| `clsx` condicional complejo en JSX               | Lookup table en `.styles.ts`                      |
| Utilidades Tailwind default (`p-4`, `shadow-md`) | Solo `btc-*` (`p-btc-4`, `shadow-btc-2`)          |
| `transition-all`                                 | `transition-colors`, `transition-opacity`, etc.   |
| `any` en TypeScript                              | Tipos estrictos, `unknown` si necesario           |
| Iconos como `ReactNode`                          | `string` (nombre Lucide) vía `Icon` wrapper       |
| Props `variant` legacy                           | `tone` + `emphasis`                               |
| Props `elevated` boolean                         | `emphasis="raised"`                               |
| Props `leftIcon`/`rightIcon`                     | `iconStart`/`iconEnd`                             |
| Tamaños 3 valores                                | 5 valores: `xs` `sm` `md` `lg` `xl`               |
| Tests de implementación (`toHaveBeenCalledWith`) | Tests de comportamiento (clases, ARIA, callbacks) |
| Stories sin `argTypes`                           | `argTypes` completos con `table.category`         |

---

## 7. Referencias Cruzadas

| Documento                                | Sección                                              |
| ---------------------------------------- | ---------------------------------------------------- |
| `docs/tokens/especificacion-api.md`      | Props canónicas por componente                       |
| `docs/tokens/paleta-visual.md`           | Tokens de color y contraste                          |
| `docs/tokens/dimensiones-disposicion.md` | Espaciado, elevación, z-index, reglas `check:design` |
| `docs/gobernanza/cumplimiento.md`        | 12 reglas visuales + guardarraíl                     |
| `docs/glosario-api.md`                   | Vocabulario canónico v1.0.0                          |
| `MIGRACION-REPO.md`                      | Tabla API antigua → nueva, aliases deprecados        |

---

_Última actualización: 2026-11-25 — v1.0.0-draft_
