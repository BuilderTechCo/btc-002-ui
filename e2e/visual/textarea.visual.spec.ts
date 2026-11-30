import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** TextArea visual regression tests */
test.describe('TextArea', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'textarea',
      storyUrl: '/iframe.html?id=components-textarea--default',
    });
  });
});
