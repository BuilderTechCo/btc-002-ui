import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** FileUpload visual regression tests */
test.describe('FileUpload', () => {
  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'file-upload',
      storyUrl: '/iframe.html?id=components-fileupload--default',
    });
  });
});
