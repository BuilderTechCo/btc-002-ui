import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** LinkButton visual regression tests */
test.describe('LinkButton', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'link-button',
      storyUrl: '/iframe.html?id=components-linkbutton--default',
    });
  });
});
