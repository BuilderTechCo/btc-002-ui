---
title: Referencia de API pública
sidebar_label: API pública
---

# Referencia de API pública

Fuente: `src/index.ts` y el campo `exports` de `package.json`.

## Componentes y tipos

| Export                                                                                           | Tipos exportados                                                          | Sub-ruta                            |
| :----------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------ | :---------------------------------- |
| `Button`                                                                                         | `ButtonProps`, `ButtonVariant`, `ButtonSize`                              | `@buildertechco/ui/button`          |
| `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `CardActions` | `CardProps`, `CardVariant`, `CardPadding`, `Card*Props`                   | `@buildertechco/ui/card`            |
| `Dialog`, `DialogHeader`, `DialogContent`, `DialogFooter`, `DialogClose`                         | `DialogProps`, `DialogSize`, `DialogAlign`, `Dialog*Props`                | `@buildertechco/ui/dialog`          |
| `Select`                                                                                         | `SelectProps`, `SelectOption`, `SelectGroup`, `SelectSide`, `SelectAlign` | `@buildertechco/ui/select`          |
| `Table`                                                                                          | `TableProps`, `TableColumn`, `TableVariant`, `TableSize`                  | `@buildertechco/ui/table`           |
| `NavLink`                                                                                        | `NavLinkProps`                                                            | `@buildertechco/ui/nav-link`        |
| `Badge`                                                                                          | `BadgeProps`, `BadgeVariant`, `BadgeSize`                                 | `@buildertechco/ui/badge`           |
| `TextField`                                                                                      | `TextFieldProps`, `TextFieldVariant`, `TextFieldSize`                     | `@buildertechco/ui/textfield`       |
| `EmptyState`                                                                                     | `EmptyStateProps`, `EmptyStateIllustration`                               | `@buildertechco/ui/empty-state`     |
| `LoadingState`                                                                                   | `LoadingStateProps`, `LoadingStateVariant`                                | `@buildertechco/ui/loading-state`   |
| `ErrorState`                                                                                     | `ErrorStateProps`                                                         | `@buildertechco/ui/error-state`     |
| `ErrorPage`                                                                                      | `ErrorPageProps`, `ErrorPageCode`                                         | `@buildertechco/ui/error-page`      |
| `CopyButton`                                                                                     | `CopyButtonProps`                                                         | `@buildertechco/ui/copy-button`     |
| `BackButton`                                                                                     | `BackButtonProps`                                                         | `@buildertechco/ui/back-button`     |
| `ThemeToggle`                                                                                    | `ThemeToggleProps`, `Theme`                                               | `@buildertechco/ui/theme-toggle`    |
| `Skeleton`                                                                                       | `SkeletonProps`, `SkeletonVariant`                                        | `@buildertechco/ui/skeleton`        |
| `Toast`, `ToastProvider`, `ToastViewport`, `useToast`                                            | `ToastProps`, `ToastProviderProps`, `ToastViewportProps`, `ToastVariant`  | `@buildertechco/ui/toast`           |
| `Label`                                                                                          | `LabelProps`                                                              | `@buildertechco/ui/label`           |
| `Separator`                                                                                      | `SeparatorProps`, `SeparatorOrientation`, `SeparatorVariant`              | `@buildertechco/ui/separator`       |
| `Slot`                                                                                           | `SlotProps`                                                               | `@buildertechco/ui/slot`            |
| `DropdownMenu`                                                                                   | `DropdownMenuProps`, `DropdownMenu*Props`                                 | `@buildertechco/ui/dropdown-menu`   |
| `Heading`                                                                                        | `HeadingProps`, `HeadingLevel`                                            | `@buildertechco/ui/heading`         |
| `Paragraph`                                                                                      | `ParagraphProps`                                                          | `@buildertechco/ui/paragraph`       |
| `Text`                                                                                           | `TextProps`, `TextSize`, `TextTag`, `TextWeight`                          | `@buildertechco/ui/text`            |
| `Box`                                                                                            | `BoxProps`, `BoxPadding`, `BoxElevation`                                  | `@buildertechco/ui/box`             |
| `Container`                                                                                      | `ContainerProps`, `ContainerMaxWidth`, `ContainerPadding`                 | `@buildertechco/ui/container`       |
| `List`                                                                                           | `ListProps`, `ListSpacing`, `ListMarker`                                  | `@buildertechco/ui/list`            |
| `Image`                                                                                          | `ImageProps`, `ImageFit`, `ImageRatio`                                    | `@buildertechco/ui/image`           |
| `Avatar`                                                                                         | `AvatarProps`, `AvatarSize`, `AvatarShape`                                | `@buildertechco/ui/avatar`          |
| `Kpi`                                                                                            | `KpiProps`                                                                | `@buildertechco/ui/kpi`             |
| `TextArea`                                                                                       | `TextAreaProps`, `TextAreaSize`                                           | `@buildertechco/ui/textarea`        |
| `Checkbox`                                                                                       | `CheckboxProps`                                                           | `@buildertechco/ui/checkbox`        |
| `Switch`                                                                                         | `SwitchProps`, `SwitchSize`                                               | `@buildertechco/ui/switch`          |
| `Radio`, `RadioGroup`                                                                            | `RadioProps`, `RadioGroupProps`, `RadioGroupOrientation`                  | `@buildertechco/ui/radio`           |
| `NumberField`                                                                                    | `NumberFieldProps`                                                        | `@buildertechco/ui/number-field`    |
| `PasswordField`                                                                                  | `PasswordFieldProps`                                                      | `@buildertechco/ui/password-field`  |
| `PhoneField`                                                                                     | `PhoneFieldProps`                                                         | `@buildertechco/ui/phone-field`     |
| `Slider`                                                                                         | `SliderProps`                                                             | `@buildertechco/ui/slider`          |
| `FileUpload`                                                                                     | `FileUploadProps`                                                         | `@buildertechco/ui/file-upload`     |
| `LinkButton`                                                                                     | `LinkButtonProps`, `LinkButtonVariant`, `LinkButtonSize`                  | `@buildertechco/ui/link-button`     |
| `ButtonGroup`                                                                                    | `ButtonGroupProps`, `ButtonGroupOrientation`                              | `@buildertechco/ui/button-group`    |
| `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`                                                       | `TabsProps`, `TabsListProps`, `TabsTabProps`, `TabsPanelProps`            | `@buildertechco/ui/tabs`            |
| `Breadcrumbs`                                                                                    | `BreadcrumbsProps`, `BreadcrumbItem`                                      | `@buildertechco/ui/breadcrumbs`     |
| `Pagination`                                                                                     | `PaginationProps`                                                         | `@buildertechco/ui/pagination`      |
| `Sidebar`                                                                                        | `SidebarProps`                                                            | `@buildertechco/ui/sidebar`         |
| `Steps`                                                                                          | `StepsProps`, `StepItem`                                                  | `@buildertechco/ui/steps`           |
| `Progress`                                                                                       | `ProgressProps`, `ProgressVariant`, `ProgressSize`                        | `@buildertechco/ui/progress`        |
| `Alert`                                                                                          | `AlertProps`, `AlertVariant`                                              | `@buildertechco/ui/alert`           |
| `StatusNetwork`                                                                                  | `StatusNetworkProps`, `StatusNetworkStatus`, `StatusNetworkSize`          | `@buildertechco/ui/status-network`  |
| `Tooltip`                                                                                        | `TooltipProps`, `TooltipSide`                                             | `@buildertechco/ui/tooltip`         |
| `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`                             | `AccordionProps`, `Accordion*Props`                                       | `@buildertechco/ui/accordion`       |
| `Drawer`                                                                                         | `DrawerProps`, `DrawerSide`, `DrawerSize`                                 | `@buildertechco/ui/drawer`          |
| `DownloadButton`                                                                                 | `DownloadButtonProps`, `DownloadButtonVariant`, `DownloadButtonSize`      | `@buildertechco/ui/download-button` |
| `Spinner`                                                                                        | `SpinnerProps`, `SpinnerSize`                                             | `@buildertechco/ui/lib/spinner`     |
| `Icon`                                                                                           | `IconProps`, `IconName`, `IconCategory`, `IconSize`                       | `@buildertechco/ui/lib/icon`        |
| `clsx`                                                                                           | `ClassValue`                                                              | `@buildertechco/ui/lib/classnames`  |
| `getFontSans`, `getFontMono`, `getFontDisplay`                                                   | —                                                                         | `@buildertechco/ui/lib/fonts`       |

## Estilos

| Sub-ruta                               | Contenido                                   |
| :------------------------------------- | :------------------------------------------ |
| `@buildertechco/ui/styles/globals.css` | Tokens + `@theme` + utilidades + reset base |
| `@buildertechco/ui/styles/tokens.css`  | Primitivas, roles y aliases legacy          |

## Convenciones

- `forwardRef` y `displayName` en componentes base.
- Props nativas extendidas con `Omit` cuando se sobrescriben (`size`, `onChange`).
- Compound components vía `Object.assign` en `Card`, `Dialog`, `DropdownMenu`, `Tabs`, `Accordion` y `Radio` (`Radio.Group`).
- Type aliases para props vacías; sin `any`.
- Iconos por nombre (`leftIcon="plus"`).

La descripción detallada de cada componente está en el [catálogo](componentes/index.md) y sus demostraciones en [Storybook](demos-storybook.mdx).
