import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Text visual regression tests */
test.describe('Text', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'text',
      storyUrl: '/iframe.html?id=components-text--default',
    });
  });
});
