import { expect, test } from '@playwright/test';

const OVERVIEW = '/shielded-preview?view=projects&project=crosslink';

test.describe('What Crosslink is', () => {
  test('the explanation opens the FAQ answer it sums up, and Back returns to it', async ({ page }) => {
    await page.goto(OVERVIEW);
    const box = page.locator('#project-what-it-is');
    await expect(box.getByRole('heading', { name: 'What is Crosslink?' })).toBeVisible();
    await box.getByRole('link').click();
    await expect(page.getByRole('button', { name: 'What is Crosslink?' })).toHaveAttribute('aria-expanded', 'true');
    await page.goBack();
    await expect(box).toBeVisible();
  });
});
