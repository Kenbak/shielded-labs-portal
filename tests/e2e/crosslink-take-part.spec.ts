import { expect, test } from '@playwright/test';

const OVERVIEW = '/shielded-preview?view=projects&project=crosslink';

test.describe('Ways to take part in Crosslink', () => {
  test('each link opens its own path, whatever the reader opened before', async ({ page }) => {
    const box = page.locator('#project-take-part');
    const path = page.getByRole('navigation', { name: 'Choose how to contribute' }).locator('button[aria-current]');
    await page.goto(OVERVIEW);
    await box.getByRole('link', { name: 'Run a finalizer' }).click();
    await expect(path).toHaveText('Operate');
    // The guide remembers the last path of the visit; the link still opens the one it names.
    await page.getByRole('navigation', { name: 'Project sections' }).getByRole('link', { name: 'Overview' }).click();
    await box.getByRole('link', { name: 'Test the app' }).click();
    await expect(path).toHaveText('Test');
    await page.reload();
    await expect(path).toHaveText('Test');
  });
});
