export interface FileUploadProps {
  /** Tipos aceptados (atributo accept del input file) */
  accept?: string;

  /** Permitir seleccionar varios archivos */
  multiple?: boolean;

  /** Número máximo de archivos */
  maxFiles?: number;

  /** Tamaño máximo por archivo en bytes */
  maxSizeBytes?: number;

  /** Deshabilitado */
  disabled?: boolean;

  /** Label del campo */
  label?: string;

  /** Texto de ayuda (se oculta cuando hay error) */
  helpText?: string;

  /** Estado de error (p. ej. fallo al procesar; la validación de límites es interna) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert") */
  invalidMessage?: string;

  /** Texto del botón examinar */
  browseLabel?: string; // default: "Examinar"

  /** Callback con la lista de archivos seleccionada; recibe el valor, nunca el evento */
  onFilesChange?: (files: File[]) => void;

  /** Clases adicionales */
  className?: string;
}
