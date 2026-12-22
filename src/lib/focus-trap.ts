import { useEffect, useRef } from 'react';

const focusableSelector = [
  'a[href]',
  'area[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  'iframe',
  'object',
  'embed',
  'audio[controls]',
  'video[controls]',
  '[contenteditable="true"]',
  '[tabindex]',
].join(', ');

const hiddenAncestorSelector = '[hidden], [inert], [aria-hidden="true"]';

export function makeOutsideInert(container: HTMLElement): () => void {
  const previousInert = new Map<HTMLElement, boolean>();
  let current: HTMLElement | null = container;

  while (current && current !== document.body) {
    const parent: HTMLElement | null = current.parentElement;
    if (!parent) break;

    for (const sibling of Array.from(parent.children)) {
      if (
        sibling instanceof HTMLElement &&
        sibling !== current &&
        !previousInert.has(sibling)
      ) {
        previousInert.set(sibling, sibling.hasAttribute('inert'));
        sibling.setAttribute('inert', '');
      }
    }

    current = parent;
  }

  return () => {
    for (const [element, wasInert] of previousInert) {
      if (wasInert) {
        element.setAttribute('inert', '');
      } else {
        element.removeAttribute('inert');
      }
    }
  };
}

function isVisibleWithin(
  element: HTMLElement,
  container: HTMLElement,
): boolean {
  let current: HTMLElement | null = element;

  while (current) {
    const { display, visibility } = window.getComputedStyle(current);
    if (
      display === 'none' ||
      visibility === 'hidden' ||
      visibility === 'collapse'
    ) {
      return false;
    }
    if (current === container) return true;
    current = current.parentElement;
  }

  return false;
}

export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(focusableSelector),
  ).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.matches(':disabled') &&
      !element.closest(hiddenAncestorSelector) &&
      isVisibleWithin(element, container),
  );
}

export function trapTabKey(container: HTMLElement, event: KeyboardEvent): void {
  if (event.key !== 'Tab') return;

  const focusableElements = getFocusableElements(container);
  if (focusableElements.length === 0) {
    event.preventDefault();
    container.focus();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  if (!firstElement || !lastElement) {
    event.preventDefault();
    container.focus();
    return;
  }

  const activeElement = document.activeElement;
  const activeIndex =
    activeElement instanceof HTMLElement
      ? focusableElements.indexOf(activeElement)
      : -1;

  if (activeIndex === -1) {
    event.preventDefault();
    (event.shiftKey ? lastElement : firstElement).focus();
  } else if (event.shiftKey && activeIndex === 0) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && activeIndex === focusableElements.length - 1) {
    event.preventDefault();
    firstElement.focus();
  }
}

interface ModalFocusOptions {
  open: boolean;
  containerRef: { current: HTMLElement | null };
  onClose: () => void;
  closeOnEscape: boolean;
}

export function useModalFocus({
  open,
  containerRef,
  onClose,
  closeOnEscape,
}: ModalFocusOptions): void {
  const onCloseRef = useRef(onClose);
  const closeOnEscapeRef = useRef(closeOnEscape);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const previousBodyOverflow = useRef('');

  onCloseRef.current = onClose;
  closeOnEscapeRef.current = closeOnEscape;

  useEffect(() => {
    if (!open) return;

    const container = containerRef.current;
    if (!container) return;

    previousActiveElement.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    previousBodyOverflow.current = document.body.style.overflow;

    const firstFocusable = getFocusableElements(container)[0];
    (firstFocusable ?? container).focus();
    const restoreBackground = makeOutsideInert(container);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscapeRef.current) {
        onCloseRef.current();
        return;
      }

      trapTabKey(container, event);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousBodyOverflow.current;
      restoreBackground();
      previousActiveElement.current?.focus();
    };
  }, [open, containerRef]);
}
