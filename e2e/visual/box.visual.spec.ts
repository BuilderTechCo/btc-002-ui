import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Box visual regression tests */
test.describe('Box', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'box',
      storyUrl: '/iframe.html?id=components-box--default',
    });
  });
});
