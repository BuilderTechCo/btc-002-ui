import { expect, test, type Page } from '@playwright/test';

const MINIMUM_TARGET_SIZE = 24;

async function openStory(page: Page, storyId: string, args = '') {
  await page.goto(`/iframe.html?id=${storyId}${args}&viewMode=story`);
}

async function expectTargetSize(page: Page, name: string | RegExp) {
  const target = page.getByRole('button', { name });
  await expect(target).toBeVisible();
  await page.evaluate(async () => {
    await Promise.all(
      document
        .getAnimations()
        .map((animation) => animation.finished.catch(() => undefined)),
    );
  });
  const bounds = await target.evaluate((element) => {
    const { width, height } = element.getBoundingClientRect();
    return { width, height };
  });

  expect(bounds.width, `${String(name)} width`).toBeGreaterThanOrEqual(
    MINIMUM_TARGET_SIZE,
  );
  expect(bounds.height, `${String(name)} height`).toBeGreaterThanOrEqual(
    MINIMUM_TARGET_SIZE,
  );
}

test.describe('accessibility target sizes', () => {
  test('removal and dismiss controls render at least 24×24 CSS pixels', async ({
    page,
  }) => {
    await openStory(page, 'components-select--multiple-searchable');
    await expectTargetSize(page, 'Quitar Apple');
    await expectTargetSize(page, 'Limpiar selección');

    await openStory(page, 'components-select--clearable');
    await expectTargetSize(page, 'Limpiar selección');

    await openStory(page, 'components-badge--removable');
    await expectTargetSize(page, 'Eliminar');

    await openStory(page, 'components-alert--dismissible');
    await expectTargetSize(page, 'Cerrar alerta');

    await openStory(page, 'components-toast--default');
    await expectTargetSize(page, 'Cerrar notificación');

    await openStory(page, 'components-fileupload--default');
    await page.locator('input[type="file"]').setInputFiles({
      name: 'contrato.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('archivo de prueba'),
    });
    await expectTargetSize(page, 'Quitar contrato.pdf');
  });

  test('disabled LinkButton y BackButton no entran en Tab ni navegan con Enter', async ({
    page,
  }) => {
    const disabledStories = [
      {
        id: 'components-linkbutton--disabled',
        name: 'No disponible',
        args: '',
      },
      {
        id: 'components-backbutton--as-link',
        name: 'Volver (como enlace)',
        args: '&args=disabled:true',
      },
    ];

    for (const story of disabledStories) {
      await openStory(page, story.id, story.args);
      const link = page.getByRole('link', { name: story.name });
      await expect(link).toHaveAttribute('aria-disabled', 'true');
      await expect(link).toHaveAttribute('tabindex', '-1');

      const storyUrl = page.url();
      await page.keyboard.press('Tab');
      expect(
        await link.evaluate((element) => element === document.activeElement),
      ).toBe(false);

      await link.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(storyUrl);
    }
  });
});
