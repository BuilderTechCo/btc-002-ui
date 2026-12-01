import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Drawer visual regression tests */
test.describe('Drawer', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'drawer',
      storyUrl: '/iframe.html?id=components-drawer--default',
    });
  });
});
