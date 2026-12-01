import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** StatusNetwork visual regression tests */
test.describe('StatusNetwork', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'status-network',
      storyUrl: '/iframe.html?id=components-statusnetwork--operational',
    });
  });
});
