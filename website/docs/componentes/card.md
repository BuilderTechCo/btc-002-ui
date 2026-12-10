---
title: 'Card'
sidebar_label: 'Card'
---

# Card

Agrupar contenido relacionado en una superficie con jerarquía y acciones opcionales.

## Cuándo usarlo

Bloques de información, resúmenes, tarjetas de prospecto o contenedores de formulario.

## Cuándo evitarlo

Para diálogos modales: usa `Dialog`; para puro layout sin superficie, usa elementos semánticos.

## Importación

```tsx
import { Card } from '@buildertechco/ui';
```

**Archivo**: `src/components/card/card.types.ts`

```tsx
type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  raised?: boolean; // default: false — elevación con sombra
  bordered?: boolean; // default: false — borde visible
  padding?: CardPadding; // default: "md"
}
```

**Equivalencias del paquete 0.3.2** (`variant` → `raised` + `bordered`):

| Antes               | Ahora                                 |
| ------------------- | ------------------------------------- |
| `default`           | (default: sin `raised` ni `bordered`) |
| `outlined`          | `bordered`                            |
| `elevated`          | `raised`                              |
| `elevated-bordered` | `raised` + `bordered`                 |

Sub-componentes (todos `HTMLAttributes`):

| Sub-componente     | Elemento | Notas                                                                                                                                |
| :----------------- | :------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| `Card.Header`      | `div`    | Aplica sangrado negativo según el padding del Card. Props: `leftIcon?: ReactNode`, `onClose?: () => void`, `closeAriaLabel?: string` |
| `Card.Title`       | `h3`     | Tipografía de título                                                                                                                 |
| `Card.Description` | `p`      | Texto secundario (`text-btc-caption`, `text-btc-text-primary`)                                                                       |
| `Card.Content`     | `div`    | Contenido principal (`py-btc-3` para separación)                                                                                     |
| `Card.Footer`      | `div`    | Divisor superior y sangrado                                                                                                          |
| `Card.Actions`     | `div`    | Fila de acciones alineada a la derecha (sin borde propio)                                                                            |

```tsx
<Card raised padding="lg">
  <Card.Header>
    <Card.Title>Usuarios</Card.Title>
    <Card.Description>Lista de usuarios activos</Card.Description>
  </Card.Header>
  <Card.Content>…</Card.Content>
  <Card.Footer>
    <Card.Actions>
      <Button emphasis="quiet">Cancelar</Button>
      <Button>Guardar</Button>
    </Card.Actions>
  </Card.Footer>
</Card>

<Card raised bordered padding="md">
  <Card.Header leftIcon={<Icon name="user" category="nav" size="md" aria-hidden="true" />}>
    <Card.Title>Perfil</Card.Title>
    <Card.Description>Configuración de cuenta</Card.Description>
  </Card.Header>
  <Card.Content>Contenido de la tarjeta...</Card.Content>
</Card>

<Card>
  <Card.Header onClose={() => setOpen(false)} closeAriaLabel="Cerrar tarjeta">
    <Card.Title>Cerrar</Card.Title>
  </Card.Header>
  <Card.Content>Contenido...</Card.Content>
</Card>
```

Los exports nombrados `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `CardActions` y sus tipos están disponibles en el barrel pero marcados `@deprecated`: la API recomendada es la estática (`Card.Header`, `Card.Title`, …).

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-card` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
