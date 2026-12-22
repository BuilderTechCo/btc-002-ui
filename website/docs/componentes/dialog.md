---
title: 'Dialog'
sidebar_label: 'Dialog'
---

# Dialog

Confirmaciones, tareas de alta intensidad o contenido que exige atención modal.

## Cuándo usarlo

Cuando la acción requiere contexto exclusivo y debe bloquear el resto de la interfaz.

## Cuándo evitarlo

Para mensajes no bloqueantes: usa `Toast` o `Alert` de la app consumidora.

## Importación

```tsx
import { Dialog } from '@buildertechco/ui';
```

**Archivo**: `src/components/dialog/dialog.tsx`

```tsx
type DialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
type DialogAlign = 'center' | 'top' | 'bottom';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  size?: DialogSize; // default: "md"
  align?: DialogAlign; // default: "center"
  closeOnOverlayClick?: boolean; // default: true
  closeOnEscape?: boolean; // default: true
  portal?: boolean; // default: true
  portalId?: string; // si no existe, document.body
}
```

Comportamiento:

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` y `aria-describedby` cuando hay `title`/`description`.
- Al abrir, enfoca el primer control disponible (o el diálogo si no hay ninguno); `Tab`/`Shift+Tab` quedan dentro, el exterior se marca `inert`, y al cerrar se restaura el foco previo.
- Bloquea el scroll del `body` mientras está abierto.
- Si hay `title` o `description`, renderiza un header con el botón de cierre. Si no, el cierre es absoluto en la esquina.

Sub-componentes:

```tsx
<Dialog.Close onClose={close} />   // button con aria-label="Cerrar"
<Dialog.Header>…</Dialog.Header>
<Dialog.Content>…</Dialog.Content>
<Dialog.Footer>…</Dialog.Footer>
```

```tsx
import { useState } from 'react';

function ConfirmarEliminar() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      title='Confirmar eliminación'
      description='Esta acción no se puede deshacer.'
      size='md'
    >
      <p className='text-btc-body text-btc-text-secondary'>
        ¿Eliminar el registro seleccionado?
      </p>
      <Dialog.Footer className='flex justify-end gap-btc-2 mt-btc-4'>
        <Button tone='brand' emphasis='quiet' onClick={() => setOpen(false)}>
          Cancelar
        </Button>
        <Button tone='danger' emphasis='strong' onClick={() => setOpen(false)}>
          Eliminar
        </Button>
      </Dialog.Footer>
    </Dialog>
  );
}
```

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-dialog` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `placement` (`center|top|bottom`) sustituye a `align`.
