// @buildertechco/ui - FileUpload Component
// Dropzone accesible con drag & drop, validación cliente (maxFiles/maxSize) y lista de archivos
// Sin subida en red: solo selección y gestión de archivos en UI

'use client';

import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { FileUploadProps } from './file-upload.types';
import { fileUploadStyles } from './file-upload.styles';

/** Tamaño legible (B/KB/MB/GB) */
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1).replace(/\.0$/, '')} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1).replace(/\.0$/, '')} MB`;
  return `${(mb / 1024).toFixed(1).replace(/\.0$/, '')} GB`;
}

export const FileUpload = forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      accept,
      multiple = false,
      maxFiles,
      maxSizeBytes,
      disabled = false,
      label,
      helpText,
      invalid = false,
      invalidMessage,
      browseLabel = 'Examinar',
      onFilesChange,
      className = '',
    },
    ref,
  ) => {
    const generatedId = useId();
    const helpId = `${generatedId}-help`;
    const inputRef = useRef<HTMLInputElement>(null);
    const [files, setFiles] = useState<File[]>([]);
    const [validationMessage, setValidationMessage] = useState<string | null>(
      null,
    );
    const [dragging, setDragging] = useState(false);

    const hasError = invalid || validationMessage !== null;
    const visibleMessage = (invalid && invalidMessage) || validationMessage;

    function openPicker() {
      if (disabled) return;
      inputRef.current?.click();
    }

    /** Valida en cliente (UI state) y añade; si excede límites NO añade nada */
    function addFiles(incoming: File[]) {
      if (incoming.length === 0) return;
      if (maxFiles !== undefined && files.length + incoming.length > maxFiles) {
        setValidationMessage(
          `Máximo ${maxFiles} archivo${maxFiles === 1 ? '' : 's'}.`,
        );
        return;
      }
      if (maxSizeBytes !== undefined) {
        const oversized = incoming.some((file) => file.size > maxSizeBytes);
        if (oversized) {
          setValidationMessage(
            `Cada archivo debe pesar como máximo ${formatBytes(maxSizeBytes)}.`,
          );
          return;
        }
      }
      const next = [...files, ...incoming];
      setFiles(next);
      setValidationMessage(null);
      onFilesChange?.(next);
    }

    function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
      const selected = Array.from(e.target.files ?? []);
      // Permitir re-seleccionar el mismo archivo más adelante
      e.target.value = '';
      addFiles(selected);
    }

    function handleDrop(e: DragEvent<HTMLDivElement>) {
      e.preventDefault();
      setDragging(false);
      if (disabled) return;
      addFiles(Array.from(e.dataTransfer?.files ?? []));
    }

    function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
      if (disabled) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPicker();
      }
    }

    function removeFile(index: number) {
      const next = files.filter((_, i) => i !== index);
      setFiles(next);
      setValidationMessage(null);
      onFilesChange?.(next);
    }

    return (
      <div ref={ref} className={clsx(fileUploadStyles.wrapper, className)}>
        {label && <p className={fileUploadStyles.label}>{label}</p>}

        <div
          role='button'
          tabIndex={disabled ? -1 : 0}
          aria-label={label ?? 'Añadir archivos'}
          aria-disabled={disabled || undefined}
          aria-describedby={helpText && !hasError ? helpId : undefined}
          onClick={() => openPicker()}
          onKeyDown={handleKeyDown}
          onDragOver={(e) => {
            if (disabled) return;
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={clsx(
            fileUploadStyles.dropzone,
            fileUploadStyles.state({ dragging, hasError, disabled }),
          )}
        >
          <Icon name='upload' category='action' size='lg' aria-hidden='true' />
          <p className={fileUploadStyles.hint}>
            Arrastra archivos aquí o haz clic para seleccionar
          </p>
          <button
            type='button'
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation();
              openPicker();
            }}
            className={fileUploadStyles.browseButton}
          >
            {browseLabel}
          </button>
        </div>

        <input
          ref={inputRef}
          type='file'
          accept={accept}
          multiple={multiple}
          hidden
          onChange={handleInputChange}
        />

        {files.length > 0 && (
          <ul role='list' aria-live='polite' className={fileUploadStyles.list}>
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className={fileUploadStyles.listItem}
              >
                <Icon
                  name='file'
                  category='empty'
                  size='sm'
                  aria-hidden='true'
                />
                <span className={fileUploadStyles.fileName}>{file.name}</span>
                <span className={fileUploadStyles.fileSize}>
                  {formatBytes(file.size)}
                </span>
                <button
                  type='button'
                  aria-label={`Quitar ${file.name}`}
                  onClick={() => removeFile(index)}
                  className={fileUploadStyles.removeButton}
                >
                  <Icon
                    name='close'
                    category='action'
                    size='xs'
                    aria-hidden='true'
                  />
                </button>
              </li>
            ))}
          </ul>
        )}

        {visibleMessage && (
          <p role='alert' className={fileUploadStyles.message}>
            {visibleMessage}
          </p>
        )}

        {helpText && !hasError && (
          <p id={helpId} className={fileUploadStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

FileUpload.displayName = 'FileUpload';

export default FileUpload;
