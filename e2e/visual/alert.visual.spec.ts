import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Alert visual regression tests */
test.describe('Alert', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'alert',
      storyUrl: '/iframe.html?id=components-alert--default',
    });
  });
});
