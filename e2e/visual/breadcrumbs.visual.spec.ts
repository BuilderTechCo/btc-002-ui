import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Breadcrumbs visual regression tests */
test.describe('Breadcrumbs', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'breadcrumbs',
      storyUrl: '/iframe.html?id=components-breadcrumbs--default',
    });
  });
});
