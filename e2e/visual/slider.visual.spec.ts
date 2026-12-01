import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Slider visual regression tests */
test.describe('Slider', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'slider',
      storyUrl: '/iframe.html?id=components-slider--default',
    });
  });
});
