import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Accordion visual regression tests */
test.describe('Accordion', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'accordion',
      storyUrl: '/iframe.html?id=components-accordion--default',
    });
  });
});
