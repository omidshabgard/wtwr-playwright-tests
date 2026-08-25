const { test, expect } = require('@playwright/test');

test('logged-in user can view My Items on profile', async ({ page }) => {
	test.setTimeout(60000);

	// Open WTWR
	await page.goto('http://localhost:3000', {
		waitUntil: 'domcontentloaded',
	});

	// Login
	await page.getByText('LogIn').click();

	await page.getByLabel('Email').fill('omidtest@example.com');
	await page.getByLabel('Password').fill('Test1234');

	await page.getByRole('button', { name: 'Login' }).click();

	// Verify redirect to profile
	await expect(page).toHaveURL(/\/profile$/);

	// Verify user
	await expect(page.getByText('Omid Test').first()).toBeVisible();

	// Click My Items
	await page.getByRole('button', { name: 'My Items' }).click();

	// Verify My Items is active
	await expect(page.getByRole('button', { name: 'My Items' })).toHaveClass(
		/font-semibold/,
	);

	// Verify Your items section
	await expect(page.getByText('Your items')).toBeVisible();

	// Verify Add New button
	await expect(page.getByRole('button', { name: '+ Add new' })).toBeVisible();

	// Verify clothing cards exist
	const cards = page.locator('.profile-cards__list .card');

	await expect(cards.first()).toBeVisible();

	const cardCount = await cards.count();

	console.log(`My Items contains ${cardCount} clothing cards.`);

	expect(cardCount).toBeGreaterThan(0);
});
