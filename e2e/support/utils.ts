import { expect } from '@playwright/test';
import type { Page, Locator } from '@playwright/test';

/** Configuración de un estado de componente para testear */
export interface ComponentState {
  /** Nombre del estado (ej: 'default', 'hover', 'disabled', 'loading') */
  name: string;
  /** Selector o función para poner el componente en este estado */
  setup?: (page: Page, component: Locator) => Promise<void>;
  /** Selector específico dentro del componente (por defecto el root) */
  selector?: string;
}

/** Opciones para testComponent */
export interface TestComponentOptions {
  /** Nombre base del componente (para screenshots: button-default-light-mobile.png) */
  componentName: string;
  /** URL de la historia en Storybook (ej: '/iframe.html?id=components-button--primary') */
  storyUrl: string;
  /** Estados a testear (default = solo estado base) */
  states?: ComponentState[];
  /** Viewports a testear (default = todos los del config) */
  viewports?: string[];
  /** Temas a testear (default = light, dark) */
  themes?: ('light' | 'dark')[];
  /** Selector del contenedor raíz del componente en la historia */
  rootSelector?: string;
  /** Esperar antes del screenshot (ms) — para animaciones, fuentes, etc. */
  waitBeforeScreenshot?: number;
  /** Máscara de áreas dinámicas (fecha, random, etc.) */
  maskSelectors?: string[];
}

/**
 * Storybook redirige `/iframe.html?id=X` a `/iframe.html?id=X&viewMode=story`.
 * Esa redirección interrumpe `page.goto` y provoca `ERR_ABORTED` o la
 * destrucción del contexto de ejecución justo después de navegar. Pedir el
 * `viewMode` explícitamente evita el redirect y hace la navegación idempotente.
 */
export function storyUrlWithViewMode(storyUrl: string): string {
  if (storyUrl.includes('viewMode=')) return storyUrl;
  const separator = storyUrl.includes('?') ? '&' : '?';
  return `${storyUrl}${separator}viewMode=story`;
}

/**
 * Navega a una story de forma robusta, reintentando abortos transitorios.
 * El tema se envía como global de Storybook: el decorator `ThemeProvider`
 * reaplica `data-theme` tras el render, así que fijarlo con `page.evaluate`
 * antes de eso se pierde y la captura sale en light.
 */
export async function gotoStory(
  page: Page,
  storyUrl: string,
  theme?: 'light' | 'dark',
): Promise<void> {
  let url = storyUrlWithViewMode(storyUrl);
  if (theme) url += `&globals=theme:${theme}`;
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('load');
      return;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 200 * (attempt + 1)));
    }
  }
  throw lastError;
}

/**
 * Test helper principal para visual regression de un componente.
 * Itera viewports × temas × estados y genera snapshots.
 */
export async function testComponent(page: Page, options: TestComponentOptions) {
  const {
    componentName,
    storyUrl,
    states = [{ name: 'default' }],
    viewports = ['mobile', 'tablet', 'laptop', 'desktop'],
    themes = ['light', 'dark'],
    rootSelector = '#storybook-root',
    waitBeforeScreenshot = 300,
    maskSelectors = [],
  } = options;

  for (const theme of themes) {
    for (const viewport of viewports) {
      // Navegar a la historia con tema; Storybook carga las stories de forma
      // diferida, así que esperamos al contenido real, no solo a la red.
      await gotoStory(page, storyUrl, theme);

      // Esperar fuentes y layout
      await page.waitForLoadState('load');
      // waitBeforeScreenshot: pausa en Node. La versión anterior usaba
      // page.waitForFunction con una promesa que resuelve undefined, que
      // waitForFunction considera falsy y reevalúa hasta agotar el timeout
      // del test (2 fallos intermitentes en la suite visual).
      if (waitBeforeScreenshot > 0) {
        await new Promise((resolve) =>
          setTimeout(resolve, waitBeforeScreenshot),
        );
      }

      // Storybook inserta el contenido de la story de forma asíncrona dentro
      // de #storybook-root; esperamos a ese contenido antes de capturar.
      const root = page.locator(rootSelector);
      await expect(page.locator(`${rootSelector} > *`).first()).toBeVisible({
        timeout: 20000,
      });

      for (const state of states) {
        const target = state.selector ? root.locator(state.selector) : root;

        // Setup del estado (hover, focus, disabled, etc.)
        if (state.setup) {
          await state.setup(page, target);
          // Estabilizar después de la interacción antes de capturar
          await new Promise((resolve) => setTimeout(resolve, 100));
        }

        // Aplicar máscaras solo si existen: las stories actuales no tienen
        // elementos dinámicos y esperar por ellos agotaría el timeout.
        for (const mask of maskSelectors) {
          const masked = page.locator(mask);
          if ((await masked.count()) > 0) {
            await masked.evaluate((el) => {
              (el as HTMLElement).style.visibility = 'hidden';
            });
          }
        }

        // Screenshot
        const snapshotName = `${componentName}-${state.name}-${theme}-${viewport}.png`;
        await expect(target).toHaveScreenshot(snapshotName, {
          // Config por test (override global si needed)
          animations: 'disabled',
          caret: 'hide',
          scale: 'css',
        });
      }
    }
  }
}

/** Helpers comunes para states */
export const StateHelpers = {
  /** Hover sobre el elemento */
  hover: async (page: Page, el: Locator) => {
    await el.hover();
    // Estabilizar: esperar a que termine la transición CSS
    await el.waitFor({ state: 'attached' });
  },

  /** Focus visible (Tab) */
  focus: async (page: Page, el: Locator) => {
    await el.focus();
    await el.waitFor({ state: 'visible' });
  },

  /** Click y esperar */
  click: async (page: Page, el: Locator) => {
    await el.click();
    await page.waitForLoadState('load');
  },

  /** Deshabilitado (si el componente lo soporta via data attribute) */
  disabled: async (_page: Page, el: Locator) => {
    await el.evaluate((node) => {
      (node as HTMLElement).setAttribute('data-disabled', 'true');
      (node as HTMLElement).setAttribute('aria-disabled', 'true');
    });
  },

  /** Loading state */
  loading: async (_page: Page, el: Locator) => {
    await el.evaluate((node) => {
      (node as HTMLElement).setAttribute('data-loading', 'true');
    });
  },

  /** Error state */
  error: async (_page: Page, el: Locator) => {
    await el.evaluate((node) => {
      (node as HTMLElement).setAttribute('data-error', 'true');
    });
  },
};

/** Genera nombre de snapshot consistente */
export function snapshotName(
  component: string,
  variant: string,
  theme: string,
  viewport: string,
): string {
  return `${component}-${variant}-${theme}-${viewport}.png`;
}

/** Configura viewport y tema en una sola llamada */
export async function setupViewport(
  page: Page,
  viewport: { width: number; height: number },
  theme: 'light' | 'dark',
) {
  await page.setViewportSize(viewport);
  await page.evaluate((t) => {
    document.documentElement.setAttribute('data-theme', t);
  }, theme);
  await page.waitForLoadState('load');
}
