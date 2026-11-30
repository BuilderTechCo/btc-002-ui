---
title: Patrones de interfaz
sidebar_label: Patrones
---

# Patrones de interfaz

Patrones reconstruidos a partir de `docs/patrones.md` de la documentación de referencia. Los ejemplos usan únicamente componentes y tokens reales del paquete.

## Formularios

```tsx
import { Button, Label, TextField } from '@buildertechco/ui';

export function Formulario() {
  return (
    <form className='flex flex-col gap-btc-4'>
      <div className='flex flex-col gap-btc-2'>
        <Label htmlFor='correo'>Correo corporativo</Label>
        <TextField
          id='correo'
          type='email'
          placeholder='nombre@empresa.com'
          required
        />
      </div>
      <Button type='submit' tone='brand' emphasis='strong'>
        Guardar
      </Button>
    </form>
  );
}
```

- Usa `Label` con `htmlFor` y el mismo `id` en el control.
- Los errores se asocian con `aria-describedby` y `aria-invalid`.
- La validación visible es responsabilidad de la app; `TextField` expone `error` y `helperText`.

## Tablas densas

```tsx
<Table
  columns={[
    { key: 'empresa', header: 'Empresa' },
    { key: 'estado', header: 'Estado' },
  ]}
  data={filas}
/>
```

- Encabezados con `scope="col"` y caption accesible mediante la prop `caption` de `Table`.
- `Badge` para estados; `Skeleton` mientras carga; `EmptyState` cuando no hay datos.
- `Table` incorpora ordenación (`sortable`, `onSort`) y selección (`selectable`, `onSelectionChange`) como props nativas.

## Estados de contenido

| Situación       | Componente                  |
| :-------------- | :-------------------------- |
| Cargando        | `LoadingState` o `Skeleton` |
| Sin datos       | `EmptyState` con acción     |
| Error local     | `ErrorState` con reintento  |
| Error de página | `ErrorPage`                 |

## Navegación

- `NavLink` para la navegación principal, con estado activo.
- `BackButton` para retroceder; `DropdownMenu` para acciones secundarias.
- `ThemeToggle` para preferencia de tema con persistencia.

## Notificaciones

```tsx
import { ToastProvider, ToastViewport, useToast } from '@buildertechco/ui';

function Guardar() {
  const { addToast } = useToast();
  return (
    <Button onClick={() => addToast({ title: 'Guardado', variant: 'success' })}>
      Guardar
    </Button>
  );
}

export function App() {
  return (
    <ToastProvider>
      <Guardar />
      <ToastViewport />
    </ToastProvider>
  );
}
```

Usa `Toast` para confirmaciones no bloqueantes; reserva `Dialog` para decisiones que exigen respuesta.

## Densidad

Los tokens de densidad existen: `--btc-density` con los pasos `--density-btc-compact | comfortable | spacious`, y las clases `table--compact`, `table--comfortable` y `table--spacious` ajustan el padding de celdas de `Table`. Aplícalas en el contenedor de la tabla.
