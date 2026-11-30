import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Checkbox visual regression tests */
test.describe('Checkbox', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'checkbox',
      storyUrl: '/iframe.html?id=components-checkbox--default',
    });
  });
});
