import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** List visual regression tests */
test.describe('List', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'list',
      storyUrl: '/iframe.html?id=components-list--default',
    });
  });
});
