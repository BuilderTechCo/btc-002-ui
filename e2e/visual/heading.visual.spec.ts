import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Heading visual regression tests */
test.describe('Heading', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'heading',
      storyUrl: '/iframe.html?id=components-heading--default',
    });
  });
});
