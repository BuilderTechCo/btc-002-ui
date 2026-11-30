---
title: 'Accordion'
sidebar_label: 'Accordion'
---

# Accordion

Lista de secciones plegables accesibles con trigger y contenido.

## Cuándo usarlo

Para agrupar contenido extenso en secciones plegables: FAQs, fichas técnicas, formularios largos por bloques.

## Cuándo evitarlo

Para contenido esencial que debe verse de un vistazo o pestañas de navegación: usa `Tabs`. Para solo un par de líneas, muestra el texto directamente.

## Importación

```tsx
import { Accordion } from '@buildertechco/ui';
```

**Archivo**: `src/components/accordion/accordion.types.ts`

```tsx
type AccordionType = 'single' | 'multiple';

interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  type?: AccordionType; // default: "single"
  collapsible?: boolean; // default: true
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

type AccordionTriggerProps = HTMLAttributes<HTMLButtonElement>;

type AccordionContentProps = HTMLAttributes<HTMLDivElement>;
```

- API compound: `Accordion.Item`, `Accordion.Trigger` y `Accordion.Content` (también exportados por nombre).
- `type="single"` reemplaza el item abierto; `type="multiple"` añade/quita.
- `collapsible` permite cerrar los items abiertos (default `true`); con `false`, en `multiple` no se puede cerrar el último.
- Modo controlado con `value`/`onValueChange` (siempre `string[]`); no controlado con `defaultValue`.
- Cada `Accordion.Item` requiere un `value` único que identifica trigger y contenido.
- Compuesto directo, sin `Collapse` aparte (glosario, decisiones de forma D1).

```tsx
<Accordion defaultValue={['descripcion']}>
  <Accordion.Item value='descripcion'>
    <Accordion.Trigger>Descripción</Accordion.Trigger>
    <Accordion.Content>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value='documentacion'>
    <Accordion.Trigger>Documentación</Accordion.Trigger>
    <Accordion.Content>
      Incluye planos, permisos y actas firmadas.
    </Accordion.Content>
  </Accordion.Item>
</Accordion>
```

## Accesibilidad

- El trigger es un `<button>` con `aria-expanded`, `aria-controls="{baseId}-content-{value}"` e `id="{baseId}-trigger-{value}"`.
- El contenido usa `role="region"`, `aria-labelledby` apuntando al trigger y `hidden` cuando está cerrado.
- El chevron es decorativo (`aria-hidden`) y rota 180° con `transition-btc-transform` cuando el item está abierto.
- El foco visible del trigger usa el patrón del Design System (`focus-visible:ring-btc-border-focus`).
- El panel de axe de la story permite comprobar roles, asociaciones trigger/contenido y contraste.

## Comportamiento responsive

- Los items ocupan el ancho del contenedor (`w-full` en el trigger) con borde inferior `border-btc-border-default`; el ancho lo define la app consumidora.
- El contenido abierto no limita su altura; para secciones muy largas considera limitar el alto del contenedor en la app.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-accordion` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
