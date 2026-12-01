# Seguridad — @buildertechco/ui

Documento de referencia sobre la postura de seguridad del paquete. La versión publicada de este contenido está en `website/docs/seguridad.md`.

## Alcance

`@buildertechco/ui` es una librería de componentes presentacionales: no ejecuta código en servidor, no accede a bases de datos ni realiza peticiones de red. Las dependencias de producción son `clsx`, `lucide-react` y `tailwind-merge`, fijadas en `pnpm-lock.yaml`.

## Prevención de XSS

No se usan `dangerouslySetInnerHTML`, `eval`, `new Function` ni asignaciones a `innerHTML` en `src/`. React escapa automáticamente las cadenas y los children. No hay parsing de JSON externo ni merge de objetos con entrada del usuario (prototype pollution).

## Límites de confianza

- `FileUpload`: valida `accept`, `maxFiles` y `maxSizeBytes` solo en cliente. El consumidor debe validar en servidor el tipo MIME real, el tamaño, las extensiones y posibles malware.
- `Avatar`: `src` se pasa a `<img>` nativo. Con URLs no confiables, aplicar allowlist de dominios y CSP en la aplicación host.
- `Icon`: el nombre se resuelve contra un mapa estático de `lucide-react`; no se evalúa ni se usa para acceder a red.
- `LinkButton`: `external` añade `rel="noopener noreferrer"`.
- `CopyButton`, `DownloadButton` y `BackButton`: usan APIs nativas y requieren contexto seguro o gesto del usuario según el caso.

## Configuración del paquete

- `"sideEffects": ["**/*.css"]` preserva los exports CSS y permite tree-shaking del JavaScript.
- Build con TypeScript estricto (`strict`, `noUncheckedIndexedAccess`).
- La librería no inyecta scripts ni estilos en línea: la CSP la define la aplicación consumidora.

## Nota

Esta auditoría cubre `src/`. La seguridad de una aplicación que consuma el paquete depende también de su CSP, de la sanitización de datos y de la validación servidora.
