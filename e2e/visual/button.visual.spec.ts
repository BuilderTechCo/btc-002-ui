import { test, expect } from '@playwright/test';
import {
  gotoStory,
  testComponent,
  StateHelpers,
  snapshotName,
} from '../support/utils';

/** Button visual regression tests */
test.describe('Button', () => {
  const STORY_URL = '/iframe.html?id=components-button--default';

  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'button',
      storyUrl: STORY_URL,
      states: [
        { name: 'default' },
        { name: 'hover', setup: StateHelpers.hover },
        { name: 'focus', setup: StateHelpers.focus },
        { name: 'disabled', setup: StateHelpers.disabled },
        { name: 'loading', setup: StateHelpers.loading },
      ],
      // Máscara para elementos dinámicos (si los hay)
      maskSelectors: ['.timestamp', '.random-id'],
    });
  });
});

/** Matriz tone × emphasis (glosario v1.0.0: variant → tone + emphasis) */
test.describe('Button - tone x emphasis matrix', () => {
  const TONES = [
    'brand',
    'neutral',
    'success',
    'warning',
    'danger',
    'info',
  ] as const;
  const EMPHASES = ['strong', 'soft', 'outline', 'quiet'] as const;

  for (const tone of TONES) {
    for (const emphasis of EMPHASES) {
      test(`${tone}-${emphasis}`, async ({ page }) => {
        const storyUrl = `/iframe.html?id=components-button--default&args=tone:${tone}&emphasis:${emphasis}`;

        await gotoStory(page, storyUrl, 'light');

        const button = page.locator('#storybook-root button');
        await expect(button).toBeVisible();
        // waitForTimeout reemplazado por waitForLoadState para estabilidad
        await page.waitForLoadState('networkidle');

        await expect(button).toHaveScreenshot(
          snapshotName('button', `${tone}-${emphasis}`, 'light', 'desktop'),
          { animations: 'disabled', caret: 'hide' },
        );
      });
    }
  }
});

/** Ejemplo: test con tema dark solo para variantes críticas */
test.describe('Button - dark theme critical variants', () => {
  const CRITICAL_TONES = ['brand', 'danger'] as const;

  for (const tone of CRITICAL_TONES) {
    test(`${tone}-dark`, async ({ page }) => {
      const storyUrl = `/iframe.html?id=components-button--default&args=tone:${tone}`;

      await gotoStory(page, storyUrl, 'dark');

      const button = page.locator('#storybook-root button');
      await expect(button).toBeVisible();
      // waitForTimeout reemplazado por waitForLoadState para estabilidad
      await page.waitForLoadState('networkidle');

      await expect(button).toHaveScreenshot(
        snapshotName('button', `${tone}-dark`, 'dark', 'desktop'),
        { animations: 'disabled', caret: 'hide' },
      );
    });
  }
});
