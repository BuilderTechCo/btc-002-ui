import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Steps visual regression tests */
test.describe('Steps', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'steps',
      storyUrl: '/iframe.html?id=components-steps--default',
    });
  });
});
