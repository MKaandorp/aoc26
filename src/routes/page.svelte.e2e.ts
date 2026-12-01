import { expect, test } from '@playwright/test';

test('home page lists the chapters and links to day 1', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('A Winter of Puzzles');
	await expect(page.locator('.toc li')).toHaveCount(12);

	await page.getByRole('link', { name: 'The Dusty Shed' }).click();
	await expect(page).toHaveURL(/\/day\/1\/$/);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('The Dusty Shed');

	await page.getByRole('link', { name: 'All chapters' }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('A Winter of Puzzles');
});
