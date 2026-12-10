import '@testing-library/jest-dom';
import { vi, beforeAll } from 'vitest';
import React from 'react';

// Sin supresión global de warnings: los avisos de React (`act()`, props de
// `<select>`) deben aflorar en el test que los provoca, no ocultarse aquí.
// Si un test concreto necesita silenciar un warning conocido y ajeno, que use
// `vi.spyOn(console, 'error')` acotado a ese caso (con `mockRestore`).
beforeAll(() => {
  // Mock ResizeObserver (not available in jsdom)
  global.ResizeObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }));

  // Mock IntersectionObserver (not available in jsdom)
  global.IntersectionObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }));

  // Mock matchMedia
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  // Mock scrollTo
  window.scrollTo = vi.fn();

  // Mock HTMLElement.scrollIntoView
  Element.prototype.scrollIntoView = vi.fn();

  // Mock navigator.clipboard (not available in jsdom)
  Object.defineProperty(navigator, 'clipboard', {
    writable: true,
    value: {
      writeText: vi.fn().mockResolvedValue(undefined),
      readText: vi.fn().mockResolvedValue(''),
    },
  });
});

// Helper to render with providers (uses createElement to avoid JSX in setup)
export function renderWithProviders(
  ui: React.ReactElement,
  options?: {
    theme?: 'light' | 'dark';
    wrapper?: React.ComponentType<{ children: React.ReactNode }>;
  },
) {
  const { theme = 'light', wrapper } = options || {};

  const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) =>
    React.createElement('div', { 'data-theme': theme }, children);

  return {
    // This will be replaced by @testing-library/react render
    // but we export it for convenience in tests
    Providers,
    wrapper: wrapper || Providers,
  };
}

// Custom matchers for design tokens
expect.extend({
  toHaveDesignToken(received: HTMLElement, token: string) {
    const styles = window.getComputedStyle(received);
    const value = styles.getPropertyValue(token).trim();
    const pass = value !== '' && value !== 'initial' && value !== 'inherit';

    return {
      pass,
      message: () =>
        pass
          ? `Expected element not to have design token ${token}`
          : `Expected element to have design token ${token} but got "${value}"`,
    };
  },
});

// Extend Vitest types
declare module 'vitest' {
  // Vitest 5: Assertion<R, T> - R is return type, T is tested value type
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Must match Vitest's Assertion<R, T>
  interface Assertion<R, T> {
    toHaveDesignToken(token: string): R;
  }
  interface AsymmetricMatchersContaining {
    toHaveDesignToken(token: string): unknown;
  }
}
