import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Tooltip visual regression tests */
test.describe('Tooltip', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'tooltip',
      storyUrl: '/iframe.html?id=components-tooltip--default',
    });
  });
});
