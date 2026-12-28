---
title: 'Table'
sidebar_label: 'Table'
---

# Table

Mostrar datos tabulares con columnas, celdas y estados de carga o vacío.

## Cuándo usarlo

Listados densos de prospectos, actividades o cualquier dataset con columnas estables.

## Cuándo evitarlo

Para diseños de tarjetas o layouts de una sola columna.

## Importación

```tsx
import { Table } from '@buildertechco/ui';
```

**Archivo**: `src/components/table/table.tsx`

```tsx
interface TableColumn<T = Record<string, unknown>> {
  key: string;
  header: string;
  accessor?: keyof T | ((row: T) => ReactNode);
  width?: string;
  minWidth?: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  render?: (value: unknown, row: T, index: number) => ReactNode;
}

interface TableProps<T = Record<string, unknown>> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey?: keyof T | ((row: T) => string) | 'id'; // default: "id"
  variant?: 'default' | 'striped' | 'bordered';
  size?: 'sm' | 'md' | 'lg';
  sortable?: boolean;
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc'; // default: "asc"
  onSort?: (column: string, direction: 'asc' | 'desc') => void;
  selectable?: boolean;
  selectedRows?: string[];
  onSelectionChange?: (selectedKeys: string[]) => void;
  renderActions?: (row: T, index: number) => ReactNode;
  emptyState?: ReactNode;
  loading?: boolean;
  loadingRows?: number; // default: 5
  stickyHeader?: boolean;
  responsive?: boolean; // default: true
  caption?: string;
  className?: string;
}
```

Comportamiento:

- Las cabeceras ordenables son `<button>` reales dentro de `<th scope="col">`; el `th` lleva `aria-sort="ascending" | "descending" | "none"`.
- La selección usa checkboxes con estado indeterminado y `aria-label="Seleccionar todas las filas"`.
- `caption` se renderiza como `<caption className="sr-only">` tanto con datos como durante la carga.
- En loading, la tabla expone `aria-busy="true"` y una región `role="status"` polite anuncia «Cargando datos» (incluye el caption si existe).
- `emptyState` y `loading` sustituyen el cuerpo.
- `responsive` envuelve la tabla en un contenedor con scroll horizontal.

```tsx
<Table
  columns={[
    { key: 'name', header: 'Nombre', accessor: 'name', sortable: true },
    { key: 'email', header: 'Email', accessor: 'email' },
    { key: 'role', header: 'Rol', accessor: 'role', align: 'center' },
  ]}
  data={users}
  rowKey='id'
  sortable
  sortColumn={sortColumn}
  sortDirection={sortDirection}
  onSort={(column, direction) => {
    setSortColumn(column);
    setSortDirection(direction);
  }}
  selectable
  selectedRows={selected}
  onSelectionChange={setSelected}
  caption='Usuarios del sistema'
/>
```

`TableColumn`, `TableVariant` y `TableSize` se exportan desde el barrel.

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-table` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `density` (`sm|md|lg`) sustituye a `size`.
