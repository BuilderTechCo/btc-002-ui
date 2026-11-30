import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Sidebar visual regression tests */
test.describe('Sidebar', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'sidebar',
      storyUrl: '/iframe.html?id=components-sidebar--default',
    });
  });
});
