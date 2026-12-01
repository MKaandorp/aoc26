import { expect, test } from '@playwright/test';

test('day 1 page explains and solves the example', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));

	await page.goto('/day/1');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('The Dusty Shed');
	await expect(page.locator('svg.shed-scene')).toBeVisible();

	await page.getByRole('button', { name: 'Stack them all' }).click();
	await expect(page.locator('.picked-list')).toHaveText('57 (×6), 43 (×5), 76 (×4)');

	const answers = page.locator('.answers');
	await expect(answers).toContainText('57 × 43 × 76 = 186,276');
	await expect(answers).toContainText('55 × 45 × 78 = 193,050');

	expect(errors).toEqual([]);
});
