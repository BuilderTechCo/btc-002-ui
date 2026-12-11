<!--
name: "🚀 Release"
about: "Prepara y documenta una nueva versión de @buildertechco/ui"
title: "[Release]: 🚀 v<X.Y.Z>"
labels: "release"
-->

# Descripción

<!-- 1-3 líneas: foco del release y versión anterior de la que parte -->

Describe brevemente de qué trata esta versión.

## Motivación

<!-- Por qué se publica ahora. Qué hito o necesidad cubre (p. ej., «acerca el DS a v1.0.0») -->

Explica por qué se publica esta versión.

## Cambios incluidos

<!-- Elimina las secciones que no apliquen; ninguna debe quedar vacía -->

### Breaking changes

<!-- Cambios incompatibles en el API -->

| Antes | Después | Notas |
| ----- | ------- | ----- |
|       |         |       |

### Nuevo

-

### Mejorado

<!-- Incluye accesibilidad (a11y), props y estilos -->

-

### Corregido

-

### Deprecado

<!-- Qué se deprecia, su reemplazo y en qué versión se elimina -->

-

## Componentes afectados

<!-- Una línea por componente: nuevo / cambiado / corregido -->

-

## Compatibilidad

<!-- Versiones mínimas de React, TypeScript y Node; cambios en peerDependencies -->

-

## Issues / HU incluidos

<!-- Enlaces a las issues, HU o PR que entran en este release -->

-

## Alcance

**Dentro del alcance:**

-

**Fuera del alcance:**

<!-- Explícito: lo que se dejó deliberadamente para otra versión -->

-

## Tareas

- [ ] Actualizar CHANGELOG
- [ ] Revisar y actualizar la documentación afectada (README, docs/, Storybook)
- [ ] Definir el número de versión en `package.json`
- [ ] Verificar que todos los gates estén en verde
- [ ] Publicar el release y el paquete

## Criterios de aceptación

<!-- Cómo se sabe que el release está listo. Verificable, sin ambigüedades. -->

- [ ] El CHANGELOG refleja todos los cambios incluidos
- [ ] Los breaking changes tienen su tabla de migración
- [ ] La documentación coincide con el API publicado
- [ ] Lint, typecheck y todos los tests pasan

## Notas de actualización

<!-- Solo si hay pasos manuales para quien actualiza -->

```bash
pnpm add @buildertechco/ui@<X.Y.Z>
```

## Archivos afectados

<!-- Solo si ya se conocen -->

-
