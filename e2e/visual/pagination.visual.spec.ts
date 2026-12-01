import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Pagination visual regression tests */
test.describe('Pagination', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'pagination',
      storyUrl: '/iframe.html?id=components-pagination--default',
    });
  });
});
