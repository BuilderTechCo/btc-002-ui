import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Kpi visual regression tests */
test.describe('Kpi', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'kpi',
      storyUrl: '/iframe.html?id=components-kpi--default',
    });
  });
});
