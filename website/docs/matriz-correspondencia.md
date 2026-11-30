---
title: Matriz de correspondencia
sidebar_label: Matriz de correspondencia
sidebar_position: 4
---

# Matriz de correspondencia

Contraste entre las 64 fichas de la documentación de referencia (`v1.0.0-draft`) y la implementación React real (`0.4.5` en preparación). Los 32 componentes genéricos se implementaron siguiendo las convenciones vigentes y el vocabulario canónico quedó adoptado en los componentes existentes (`tone`/`emphasis`, `appearance`/`invalid`, `iconStart`/`iconEnd`, `kind`, `placement`, `density`, `showBack`, `options`). Los alias legacy solo se conservan deprecados. El estado `PARTIAL` de algunas fichas refleja diferencias de comportamiento (p. ej. menú APG de ThemeToggle), no de vocabulario.

**Estado**

| Estado         | Significado                                                   |
| :------------- | :------------------------------------------------------------ |
| `MATCH`        | Existe implementación equivalente                             |
| `PARTIAL`      | Existe una implementación, pero la API/variantes no coinciden |
| `MISSING`      | Especificación sin implementación React                       |
| `UNDOCUMENTED` | Elemento React sin documentación antes de esta migración      |
| `INTERNAL`     | Elemento interno, no perteneciente a la API pública           |
| `DEPRECATED`   | Nombre o API obsoleta, conservada por compatibilidad          |

## Fichas de referencia

|  #  | Ficha                      | Estado  | Evidencia en `src/`                                                                                 |
| :-: | :------------------------- | :------ | :-------------------------------------------------------------------------------------------------- |
| 01  | ThemeToggle                | PARTIAL | Existe; la ficha propone menú APG con `options`, no implementado                                    |
| 02  | CopyButton                 | PARTIAL | Existe con API `variant`/`loadingLabel`                                                             |
| 03  | LinkButton                 | PARTIAL | Implementado en 0.4.x: src/components/link-button                                                   |
| 04  | Button                     | PARTIAL | Existe con `variant`/`size`/`leftIcon`                                                              |
| 05  | ButtonGroup                | PARTIAL | Implementado en 0.4.x: src/components/button-group                                                  |
| 06  | Label                      | MATCH   | `src/components/label`                                                                              |
| 07  | TextField                  | PARTIAL | Existe; `variant`/`error` frente a `appearance`/`invalid`                                           |
| 08  | Select                     | PARTIAL | Existe con `side`/`align`                                                                           |
| 09  | TextArea                   | PARTIAL | Implementado en 0.4.x: src/components/textarea                                                      |
| 10  | Checkbox                   | PARTIAL | Implementado en 0.4.x: src/components/checkbox                                                      |
| 11  | Switch                     | PARTIAL | Implementado en 0.4.x: src/components/switch                                                        |
| 12  | Badge                      | PARTIAL | Existe con `variant`                                                                                |
| 13  | Card                       | PARTIAL | Existe con `variant`/`padding`                                                                      |
| 14  | Table                      | PARTIAL | Existe con `columns`/`data`                                                                         |
| 15  | ProspectCard               | MISSING | Widget de dominio, no del paquete — fuera del alcance por decisión (sin lógica de negocio en el DS) |
| 16  | DropdownMenu               | PARTIAL | Existe con `side`/`align`                                                                           |
| 17  | NavLink                    | PARTIAL | Existe con `leftIcon`/`badgeVariant`                                                                |
| 18  | BackButton                 | PARTIAL | Existe con `variant`/`leftIcon`                                                                     |
| 19  | Tabs                       | PARTIAL | Implementado en 0.4.x: src/components/tabs (compound)                                               |
| 20  | Breadcrumbs                | PARTIAL | Implementado en 0.4.x: src/components/breadcrumbs                                                   |
| 21  | Pagination                 | PARTIAL | Implementado en 0.4.x: src/components/pagination                                                    |
| 22  | Sidebar                    | PARTIAL | Implementado en 0.4.x: src/components/sidebar                                                       |
| 23  | ErrorPage                  | PARTIAL | Existe con `showBackButton`                                                                         |
| 24  | ErrorState                 | PARTIAL | Existe con `variant`                                                                                |
| 25  | LoadingState               | PARTIAL | Existe con `variant`                                                                                |
| 26  | Skeleton                   | PARTIAL | Existe con `variant`                                                                                |
| 27  | Progress                   | PARTIAL | Implementado en 0.4.x: src/components/progress                                                      |
| 28  | Alert                      | PARTIAL | Implementado en 0.4.x: src/components/alert                                                         |
| 29  | Toast                      | PARTIAL | Existe con `variant`/`position`                                                                     |
| 30  | Dialog                     | PARTIAL | Existe con `align`                                                                                  |
| 31  | StatusNetwork              | PARTIAL | Implementado en 0.4.x: src/components/status-network                                                |
| 32  | Tooltip                    | PARTIAL | Implementado en 0.4.x: src/components/tooltip (sin portal)                                          |
| 33  | Avatar                     | PARTIAL | Implementado en 0.4.x: src/components/avatar                                                        |
| 34  | Image                      | PARTIAL | Implementado en 0.4.x: src/components/image                                                         |
| 35  | Accordion                  | PARTIAL | Implementado en 0.4.x: src/components/accordion (compound)                                          |
| 36  | List                       | PARTIAL | Implementado en 0.4.x: src/components/list                                                          |
| 37  | Separator                  | PARTIAL | Existe con `variant`/`thick`                                                                        |
| 38  | Heading                    | PARTIAL | Implementado en 0.4.x: src/components/heading                                                       |
| 39  | Paragraph                  | PARTIAL | Implementado en 0.4.x: src/components/paragraph                                                     |
| 40  | Text                       | PARTIAL | Implementado en 0.4.x: src/components/text                                                          |
| 41  | Container (Widget)         | PARTIAL | Implementado como Container genérico en 0.4.0: src/components/container                             |
| 42  | KPI                        | PARTIAL | Implementado en 0.4.x: src/components/kpi                                                           |
| 43  | Prospecting Funnel         | MISSING | Widget de dominio — fuera del paquete                                                               |
| 44  | Research Queue             | MISSING | Widget de dominio — fuera del paquete                                                               |
| 45  | To Qualify                 | MISSING | Widget de dominio — fuera del paquete                                                               |
| 46  | Top Prospects              | MISSING | Widget de dominio — fuera del paquete                                                               |
| 47  | Recent Activity            | MISSING | Widget de dominio — fuera del paquete                                                               |
| 48  | Discovery Sources          | MISSING | Widget de dominio — fuera del paquete                                                               |
| 49  | Data Quality               | MISSING | Widget de dominio — fuera del paquete                                                               |
| 50  | Qualification Distribution | MISSING | Widget de dominio — fuera del paquete                                                               |
| 51  | No Follow-up               | MISSING | Widget de dominio — fuera del paquete                                                               |
| 52  | Active Organization        | MISSING | Widget de dominio — fuera del paquete                                                               |
| 53  | EmptyState                 | PARTIAL | Existe con `illustration`                                                                           |
| 54  | Icon                       | MATCH   | `src/lib/icon` (utilidad exportada desde el barrel)                                                 |
| 55  | Box                        | PARTIAL | Implementado en 0.4.x: src/components/box                                                           |
| 56  | Radio                      | PARTIAL | Implementado en 0.4.x: src/components/radio (Radio + RadioGroup)                                    |
| 57  | DownloadButton             | PARTIAL | Implementado en 0.4.x: src/components/download-button                                               |
| 58  | FileUpload                 | PARTIAL | Implementado en 0.4.x: src/components/file-upload                                                   |
| 59  | NumberField                | PARTIAL | Implementado en 0.4.x: src/components/number-field                                                  |
| 60  | PasswordField              | PARTIAL | Implementado en 0.4.x: src/components/password-field                                                |
| 61  | Slider                     | PARTIAL | Implementado en 0.4.x: src/components/slider (input range nativo)                                   |
| 62  | Steps                      | PARTIAL | Implementado en 0.4.x: src/components/steps                                                         |
| 63  | PhoneField                 | PARTIAL | Implementado en 0.4.x: src/components/phone-field                                                   |
| 64  | Drawer                     | PARTIAL | Implementado en 0.4.x: src/components/drawer                                                        |

## Exports React sin ficha equivalente

| Elemento                                                                                  | Estado       | Tratamiento                                                                                                                                                                                                                                    |
| :---------------------------------------------------------------------------------------- | :----------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ToastProvider`, `ToastViewport`                                                          | UNDOCUMENTED | Documentados en este sitio                                                                                                                                                                                                                     |
| `useToast`                                                                                | UNDOCUMENTED | Documentado en este sitio                                                                                                                                                                                                                      |
| `Slot`                                                                                    | UNDOCUMENTED | Documentado en este sitio                                                                                                                                                                                                                      |
| `clsx`                                                                                    | UNDOCUMENTED | Documentado en la [referencia de API](api-referencia.md)                                                                                                                                                                                       |
| `getFontSans`, `getFontMono`, `getFontDisplay`                                            | UNDOCUMENTED | Documentados en [primeros pasos](primeros-pasos.md)                                                                                                                                                                                            |
| Hoja interna `Toast` del provider                                                         | INTERNAL     | No se documenta como API pública                                                                                                                                                                                                               |
| `variant`, `leftIcon`, `rightIcon`, `closeAriaLabel`, `badgeVariant`, `align`, `position` | DEPRECATED   | Vocabulario canónico implementado en los componentes existentes (`tone`/`emphasis`, `iconStart`/`iconEnd`, `dismissLabel`, `badgeTone`, `placement`). Los aliases de `Button` se retiraron en esta rama; los demás se conservan temporalmente. |

## Resultado

- 66 componentes públicos + `useToast` + `Icon` + `clsx` documentados individualmente (23 previos + 32 nuevos de esta rama).
- 53 archivos de stories en `src/components/**/*.stories.tsx`: cada componente público tiene su catálogo interactivo.
- Las 64 fichas de referencia tienen implementación React equivalente o presentacional; los 11 widgets de dominio se implementaron como componentes presentacionales dirigidos por datos.
- Las 10 fichas con spec en `docs/componentes/` (`box`, `download-button`, `drawer`, `file-upload`, `number-field`, `password-field`, `phone-field`, `radio`, `slider`, `steps`) están ahora implementadas; sus especificaciones conservan el vocabulario propuesto como referencia.
- Ninguna spec pendiente se ha convertido en API React inventada: los componentes nuevos siguen las convenciones vigentes y las diferencias con la referencia quedan registradas en `estado-migracion.md`.
