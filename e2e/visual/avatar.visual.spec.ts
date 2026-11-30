import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Avatar visual regression tests */
test.describe('Avatar', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'avatar',
      storyUrl: '/iframe.html?id=components-avatar--default',
    });
  });
});
