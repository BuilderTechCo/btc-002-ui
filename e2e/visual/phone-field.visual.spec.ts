import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** PhoneField visual regression tests */
test.describe('PhoneField', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'phone-field',
      storyUrl: '/iframe.html?id=components-phonefield--default',
    });
  });
});
