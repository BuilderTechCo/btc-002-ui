import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** PasswordField visual regression tests */
test.describe('PasswordField', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'password-field',
      storyUrl: '/iframe.html?id=components-passwordfield--default',
    });
  });
});
