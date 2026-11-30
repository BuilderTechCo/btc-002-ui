import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Image visual regression tests */
test.describe('Image', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'image',
      storyUrl: '/iframe.html?id=components-image--default',
    });
  });
});
