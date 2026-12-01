import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** DownloadButton visual regression tests */
test.describe('DownloadButton', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'download-button',
      storyUrl: '/iframe.html?id=components-downloadbutton--default',
    });
  });
});
