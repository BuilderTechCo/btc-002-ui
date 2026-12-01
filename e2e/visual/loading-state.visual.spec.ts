import { test } from '@playwright/test';
import { testComponent } from '../support/utils';

/** LoadingState visual regression tests */
test.describe('LoadingState', () => {
  const STORY_URL = '/iframe.html?id=components-loadingstate--spinner-default';

  test('visual regression', async ({ page }) => {
    await testComponent(page, {
      componentName: 'loading-state',
      storyUrl: STORY_URL,
      states: [
        { name: 'skeleton' },
        {
          name: 'skeleton-5-lines',
          setup: async (_page, el) => {
            await el.evaluate((node) => {
              (node as HTMLElement).setAttribute('data-lines', '5');
            });
          },
        },
        {
          name: 'spinner',
          setup: async (_page, el) => {
            await el.evaluate((node) => {
              (node as HTMLElement).setAttribute('data-variant', 'spinner');
            });
          },
        },
        {
          name: 'inline',
          setup: async (_page, el) => {
            await el.evaluate((node) => {
              (node as HTMLElement).setAttribute('data-variant', 'inline');
            });
          },
        },
        {
          name: 'page',
          setup: async (_page, el) => {
            await el.evaluate((node) => {
              (node as HTMLElement).setAttribute('data-variant', 'page');
            });
          },
        },
        {
          name: 'animation-wave',
          setup: async (_page, el) => {
            await el.evaluate((node) => {
              (node as HTMLElement).setAttribute('data-animation', 'wave');
            });
          },
        },
        {
          name: 'animation-pulse',
          setup: async (page, el) => {
            await el.evaluate((node) => {
              (node as HTMLElement).setAttribute('data-animation', 'pulse');
            });
            // Congela las animaciones en t=0: la captura de un pulso a mitad
            // de ciclo no es determinista (236 px de diferencia entre runs).
            await page.evaluate(() => {
              document.getAnimations().forEach((animation) => {
                animation.currentTime = 0;
                animation.pause();
              });
            });
          },
        },
      ],
    });
  });
});
