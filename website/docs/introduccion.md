---
title: Introducción
sidebar_label: Introducción
sidebar_position: 1
---

# Introducción

`@buildertechco/ui` es el Design System de BuilderTech: componentes React, tokens `--btc-*` y tema claro/oscuro sobre Tailwind CSS v4.

Esta documentación describe la **implementación real** del paquete. La fuente de verdad es `src/`; Storybook es el laboratorio interactivo y esta web es la referencia técnica.

## Tres fuentes, un solo contrato

| Fuente                      | Responsabilidad                                         |
| :-------------------------- | :------------------------------------------------------ |
| `src/` (React + TypeScript) | API real: componentes, props, variantes, hooks y tokens |
| Storybook                   | Demostraciones interactivas de los componentes reales   |
| Docusaurus (este sitio)     | Fundamentos, guías, patrones y referencia de API        |

Si una especificación de la documentación de referencia no existe en `src/`, se registra como pendiente en la [matriz de correspondencia](matriz-correspondencia.md) y **no** se presenta como funcionalidad disponible.

## Principios

- **Tokens como única verdad**: primitivas → roles semánticos → utilidades `btc-*`.
- **Componentes presentacionales**: sin red, bases de datos ni lógica de negocio.
- **Tema por roles**: `data-theme="light|dark"` en `<html>`; los portales dependen de él.
- **Accesibilidad verificable**: axe por story, contraste documentado y foco visible.
- **Coherencia por máquina**: `check:design`, contrato de exports y contrato de documentación.

## Arquitectura documental

- **Docusaurus + MDX**: este portal, en `website/`.
- **Storybook 10.6**: catálogo existente en `.storybook/`, conservado y ampliado.
- **Documentación de referencia**: `docs/` en la raíz (material migrado, no destino final).

El sitio no publica componentes propios: los ejemplos son código React + TypeScript que utiliza la API real del paquete. Las demostraciones ejecutables viven en [Storybook](demos-storybook.mdx).

## Estado de la migración

Consulta [estado de la migración](estado-migracion.md) para ver qué contenidos se migraron, qué componentes están pendientes de implementación y qué validaciones se ejecutaron.
