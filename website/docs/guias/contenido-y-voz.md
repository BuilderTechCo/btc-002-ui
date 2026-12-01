---
title: '07 · Contenido y Voz'
sidebar_label: '07 · Contenido y Voz'
---

# 07 · Contenido y Voz

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Estado:** ✅ **Completo** — Guía de estilo de contenido definida  
> **Fuente:** Principios del DS, `CONTRIBUTING.md` y `patrones.md`

---

## Visión General

Esta guía define la voz, tono y convenciones de contenido para **BuilderTech Prospect**. Aplicable a toda la UI: componentes, patrones, documentación y comunicaciones.

---

## Qué Debe Incluir Esta Sección

Para completar esta sección, se necesita definir:

### 1. Principios de Voz (Voice Principles)

| Principio       | Descripción                           | Ejemplo ✅                                      | Ejemplo ❌                                                       |
| --------------- | ------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------- |
| **Claro**       | Lenguaje llano, sin jerga innecesaria | "Guarda los cambios"                            | "Persiste la configuración"                                      |
| **Conciso**     | Una idea por oración, palabras justas | "Error al conectar"                             | "Ha ocurrido un error inesperado durante el proceso de conexión" |
| **Útil**        | Dice qué pasó y qué hacer             | "Sin internet. Revisa tu conexión."             | "Error de red"                                                   |
| **Humano**      | Contracciones, voz activa, empatía    | "No encontramos tu proyecto"                    | "Proyecto no encontrado"                                         |
| **Consistente** | Mismos términos en toda la UI         | Siempre "Proyecto", nunca "Project" / "Trabajo" | Mezcla de términos                                               |

### 2. Tono por Contexto (Tone Map)

| Contexto                       | Tono                               | Ejemplo                                                                                       |
| ------------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------- |
| **Onboarding**                 | Acogedor, guía, motivador          | "¡Bienvenida! Vamos a configurar tu espacio en 3 pasos."                                      |
| **Dashboard / Operación**      | Profesional, eficiente, escaneable | "4 proyectos activos · 12 tareas pendientes"                                                  |
| **Error Crítico**              | Directo, calmado, accionable       | "No se pudo guardar. Intenta de nuevo en unos minutos."                                       |
| **Error Usuario (Validación)** | Específico, sin culpa              | "El email debe tener formato válido (ej: nombre@empresa.com)"                                 |
| **Éxito**                      | Confirmatorio, breve               | "Proyecto creado. Ya puedes invitar a tu equipo."                                             |
| **Estado Vacío**               | Invitación a la acción             | "No hay proyectos aún. Crea el primero para empezar."                                         |
| **Confirmación Destructiva**   | Serio, claro, dos pasos            | "Esto eliminará el proyecto 'Rediseño' y todos sus datos. Escribe 'ELIMINAR' para confirmar." |
| **Ayuda / Tooltip**            | Contextual, una frase              | "Tu clave API se usa para autenticar requests al backend."                                    |

### 3. Vocabulario Controlado (Glossario)

| Término Canónico | Alias Prohibidos                      | Contexto                         |
| ---------------- | ------------------------------------- | -------------------------------- |
| Proyecto         | Project, Workspace, Space             | Navegación, breadcrumbs, títulos |
| Miembro          | Usuario, User, Colaborador            | Equipo, permisos, invitaciones   |
| Ajustes          | Settings, Configuración, Preferencias | Topbar, sidebar, onboarding      |
| Actividad        | Activity, Feed, Timeline              | Dashboard, notificaciones        |
| Plantilla        | Template, Blueprint                   | Crear proyecto, starter kits     |

### 4. Reglas de Formato

#### Fechas y Horas

```markdown
# Formato por defecto (locale ES)

- Fecha corta: 19/11/2026
- Fecha larga: 19 de noviembre de 2026
- Fecha relativa: hace 2 horas, ayer, la semana pasada
- Hora: 14:30 (24h) / 2:30 PM (12h si locale US)
- ISO en APIs: 2026-11-19T14:30:00Z
```

#### Números

```markdown
- Separador miles: 1.234 (ES) / 1,234 (US)
- Decimal: 1.234,56 (ES) / 1,234.56 (US)
- Compacto: 1.2K, 1.5M (en tarjetas, tooltips)
- Porcentajes: 12.5% (siempre con % y decimal si < 100)
```

#### Moneda

```markdown
- EUR: 1.234,56 € (ES) / €1,234.56 (US)
- USD: $1,234.56
- En tablas compactas: €1.2K
```

#### Nombres Propios

```markdown
- Producto: BuilderTech Prospect (siempre completo en primera mención)
- Feature names: PascalCase (ej: "Smart Filters", "Team Workspaces")
- Variables técnicas: camelCase en docs para devs (ej: `projectId`)
- Keys de API: UPPER_SNAKE_CASE (ej: `API_KEY`)
```

### 5. Microcopy Patterns

#### Botones (CTA)

| Acción                | Texto           | Longitud Máx |
| --------------------- | --------------- | ------------ |
| Primaria única        | Guardar cambios | 20 chars     |
| Crear nuevo           | Crear proyecto  | 18 chars     |
| Confirmar destructiva | Eliminar        | 10 chars     |
| Secundaria            | Cancelar        | 10 chars     |
| Navegación            | Volver          | 8 chars      |

#### Estados Vacíos

```
Estructura: [Icono] + [Título accionable] + [1 frase contexto] + [CTA principal]
Ejemplo:
  [Inbox] "No hay mensajes aún"
  "Cuando recibas uno, aparecerá aquí."
  [Btn: "Nuevo mensaje"]
```

#### Errores

```
Estructura: [Qué pasó] + [Por qué si útil] + [Qué hacer]
Ejemplo:
  "No se pudo conectar al servidor."
  "Verifica tu conexión e inténtalo de nuevo."
  [Btn: "Reintentar"]
```

#### Tooltips / Ayuda

```
Máx 2 líneas, 160 chars total.
Enfoque: "Qué hace esto" o "Formato esperado"
Ej: "Tu clave API autentica requests. Nunca la compartas."
```

#### Placeholders

```
Formato: "Ej: valor" o "Buscar..."
Ejemplos:
  "Ej: maria@empresa.com"
  "Buscar proyectos, personas..."
  "Ej: Rediseño Dashboard"
```

### 6. Accesibilidad en Contenido

- **Alt text**: Descriptivo, no "imagen de..." — contexto funcional
- **Link text**: Significativo fuera de contexto ("Ver proyecto Rediseño" no "Ver más")
- **Button text**: Verbo + objeto ("Guardar cambios" no "Guardar")
- **Error messages**: Específicos, accionables, sin jerga técnica
- **Loading states**: "Cargando proyectos..." no "Loading..."
- **Empty states**: Siempre con CTA o próxima acción clara

### 7. Internacionalización (i18n) — Preparación

```markdown
# Claves de traducción (estructura sugerida)

common:
save: "Guardar"
cancel: "Cancelar"
delete: "Eliminar"
confirm: "Confirmar"
close: "Cerrar"
loading: "Cargando..."
error: "Error"
success: "Éxito"

errors:
network: "Sin conexión. Revisa tu internet."
unauthorized: "Tu sesión expiró. Inicia sesión de nuevo."
forbidden: "No tienes permiso para esta acción."
not_found: "No encontrado."
validation: "Revisa los campos marcados."

empty:
projects: "No hay proyectos aún. Crea el primero."
messages: "No hay mensajes."
search: "Sin resultados para '{query}'."
```

---

## Plantilla para Definir Voz (Cuando Se Implemente)

```markdown
# Voice & Tone Guide — BuilderTech Prospect

## Brand Personality

- [ ] Atributo 1: ej. "Experto pero accesible"
- [ ] Atributo 2: ej. "Eficiente sin ser frío"
- [ ] Atributo 3: ej. "Transparente por defecto"

## Audience

- Primaria: [ej. Product Managers en B2B SaaS]
- Secundaria: [ej. Engineers, Designers, Stakeholders]

## Do's

- [ ] Usar "tú" / "tu" (segunda persona)
- [ ] Verbos de acción en botones
- [ ] Frases cortas (< 20 palabras)

## Don'ts

- [ ] No usar "usted" / "su"
- [ ] No usar jerga técnica en UI user-facing
- [ ] No culpar al usuario en errores

## Referencias

- [Material Design Writing](https://material.io/design/communication/writing.html)
- [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/)
- [Shopify Polaris Voice](https://polaris.shopify.com/content/voice-and-tone)
```

---

## Referencias

- [`Contribuir`](/docs/guias/contribuir) — Governance y procesos (sección "Content Guidelines" futura)
- [`Design#content`](/docs/design#content) — Especificación canónica sección Content
- [`patrones.md`](patrones.md) — Microcopy en patrones (forms, empty states, errors)
- [Patrones — portal](../patrones.md) — Ejemplos de copy en componentes reales
