import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Progress visual regression tests */
test.describe('Progress', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'progress',
      storyUrl: '/iframe.html?id=components-progress--default',
    });
  });
});
