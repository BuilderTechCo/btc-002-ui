import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Switch visual regression tests */
test.describe('Switch', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'switch',
      storyUrl: '/iframe.html?id=components-switch--default',
    });
  });
});
