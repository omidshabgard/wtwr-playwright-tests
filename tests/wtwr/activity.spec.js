const { test, expect } = require('@playwright/test');

test('user can open Activity and view dashboard data', async ({ page }) => {
	test.setTimeout(60000);

	await page.goto('http://localhost:3000', {
		waitUntil: 'domcontentloaded',
	});

	// Login
	await page.getByText('LogIn').click();

	await page.getByLabel('Email').fill('omidtest@example.com');
	await page.getByLabel('Password').fill('Test1234');

	await page.getByRole('button', { name: 'Login' }).click();

	// Verify redirect
	await expect(page).toHaveURL(/\/profile$/);

	// Open Activity
	await page.getByRole('button', { name: 'Activity' }).click();

	// Verify Activity button is active
	await expect(page.getByRole('button', { name: 'Activity' })).toHaveClass(
		/font-semibold/,
	);

	// Verify Activity heading
	await expect(page.getByRole('heading', { name: 'Activity' })).toBeVisible();

	// Verify summary cards
	await expect(
		page.getByRole('paragraph').filter({ hasText: 'My Items' }),
	).toBeVisible();

	await expect(
		page.getByRole('paragraph').filter({ hasText: 'Favorites' }),
	).toBeVisible();

	// Verify Recently Added section
	await expect(
		page.getByRole('heading', { name: 'Recently Added' }),
	).toBeVisible();

	// Verify at least one recent item exists
	const recentItem = page
		.locator('.rounded-xl.bg-white.p-6.shadow-sm')
		.last();

	await expect(recentItem).toBeVisible();
});
