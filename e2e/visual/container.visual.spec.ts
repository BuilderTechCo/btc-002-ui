import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Container visual regression tests */
test.describe('Container', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'container',
      storyUrl: '/iframe.html?id=components-container--default',
    });
  });
});
