---
title: Seguridad
sidebar_label: Seguridad
---

# Seguridad

`@buildertechco/ui` es una librería **presentacional**: no tiene backend, base de datos, autenticación ni acceso a red. La superficie de ataque del paquete es mínima; la seguridad final depende también de cómo la aplicación host configure CSP y valide sus propios datos.

## Superficie del paquete

- Tres dependencias de producción: `clsx`, `lucide-react` y `tailwind-merge`, con versiones fijas en `pnpm-lock.yaml` (sin `latest`).
- Sin `dangerouslySetInnerHTML`, `eval`, `new Function` ni asignaciones a `innerHTML` en componentes.
- React escapa automáticamente `children` y props de texto.
- TypeScript estricto (`strict`, `noUncheckedIndexedAccess`) en el build.

## Límites de confianza

| Componente                      | Entrada                                        | Responsabilidad del consumidor                                                                                                               |
| :------------------------------ | :--------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| `FileUpload`                    | `File[]`, `accept`, `maxFiles`, `maxSizeBytes` | Validar de nuevo **en servidor**: tipo MIME real, tamaño, extensiones y malware. El componente solo valida en cliente y nunca sube archivos. |
| `Avatar`                        | `src`                                          | Si la URL no es confiable, aplicar allowlist de dominios y CSP en la app host. `onError` muestra iniciales.                                  |
| `CopyButton`                    | `text`                                         | Requiere contexto seguro y gesto del usuario (`navigator.clipboard`).                                                                        |
| `DownloadButton` / `LinkButton` | `href`, `download`, `external`                 | `external` añade `rel="noopener noreferrer"`. Sanitizar URLs no confiables.                                                                  |
| `BackButton`                    | `href`, `fallbackHref`                         | Usa APIs nativas (`history.back`, `location.href`).                                                                                          |
| `Icon`                          | `name`                                         | Se resuelve contra un mapa estático de `lucide-react`; nunca se evalúa el texto ni se accede a red.                                          |

## Tree-shaking

`package.json` declara `"sideEffects": ["**/*.css"]`: permite descartar módulos JS sin efectos secundarios y conserva los exports CSS (`./styles/globals.css` y `./styles/tokens.css`), que sí deben incluirse en el bundle.

## CSP

La librería no inyecta scripts ni estilos en línea. La aplicación host debe definir su propia Content Security Policy.

## Cobertura OWASP aplicable

| Categoría                     | Aplicación en la librería                                                      |
| :---------------------------- | :----------------------------------------------------------------------------- |
| A03 Injection                 | Mitigado por el auto-escape de React y la ausencia de HTML dinámico.           |
| A04 Insecure Design           | Componentes presentacionales, sin lógica de negocio.                           |
| A05 Security Misconfiguration | Build con TypeScript estricto, sin `eval`; lockfile versionado.                |
| A06 Vulnerable Components     | Versiones fijas y sin `latest`; auditar con gestor de paquetes del consumidor. |
| A08 Software Integrity        | `pnpm-lock.yaml` y `packageManager` fijados.                                   |

El resto de categorías OWASP (access control, crypto, auth, logging, SSRF) no aplican a una librería de UI sin servidor.
