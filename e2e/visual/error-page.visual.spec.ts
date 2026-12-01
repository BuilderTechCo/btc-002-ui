import { test, expect } from '@playwright/test';
import { gotoStory, snapshotName } from '../support/utils';

/** ErrorPage visual regression tests */
test.describe('ErrorPage', () => {
  const STATUSES = [
    { code: 404, story: 'not-found' },
    { code: 500, story: 'server-error' },
    { code: 403, story: 'forbidden' },
    { code: 401, story: 'unauthorized' },
    { code: 503, story: 'maintenance' },
  ] as const;

  for (const { code, story } of STATUSES) {
    for (const theme of ['light', 'dark'] as const) {
      test(`status-${code}${theme === 'dark' ? '-dark' : ''}`, async ({
        page,
      }) => {
        const storyUrl = `/iframe.html?id=components-errorpage--${story}`;

        await gotoStory(page, storyUrl, theme);

        const root = page.locator('#storybook-root');
        await expect(root).toBeVisible();
        await page.waitForLoadState('networkidle');

        await expect(root).toHaveScreenshot(
          snapshotName('error-page', `${code}`, theme, 'desktop'),
          { animations: 'disabled', caret: 'hide' },
        );
      });
    }
  }
});
