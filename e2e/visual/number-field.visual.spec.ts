import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** NumberField visual regression tests */
test.describe('NumberField', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'number-field',
      storyUrl: '/iframe.html?id=components-numberfield--default',
    });
  });
});
