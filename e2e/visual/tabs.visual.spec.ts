import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Tabs visual regression tests */
test.describe('Tabs', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'tabs',
      storyUrl: '/iframe.html?id=components-tabs--default',
    });
  });
});
