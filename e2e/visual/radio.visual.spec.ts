import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Radio visual regression tests */
test.describe('Radio', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'radio',
      storyUrl: '/iframe.html?id=components-radio--default',
    });
  });
});
