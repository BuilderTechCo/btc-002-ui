import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** Paragraph visual regression tests */
test.describe('Paragraph', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'paragraph',
      storyUrl: '/iframe.html?id=components-paragraph--default',
    });
  });
});
