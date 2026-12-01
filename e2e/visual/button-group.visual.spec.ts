import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** ButtonGroup visual regression tests */
test.describe('ButtonGroup', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'button-group',
      storyUrl: '/iframe.html?id=components-buttongroup--default',
    });
  });
});
