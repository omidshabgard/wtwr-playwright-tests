const { test, expect } = require('@playwright/test');

test('user can log in and is redirected to profile', async ({ page }) => {
	test.setTimeout(60000);

	await page.goto('http://localhost:3000', {
		waitUntil: 'domcontentloaded',
	});

	// Open login modal
	await page.getByText('LogIn').click();

	// Enter credentials
	await page.getByLabel('Email').fill('omidtest@example.com');
	await page.getByLabel('Password').fill('Test1234');

	// Login
	await page.getByRole('button', { name: 'Login' }).click();

	// Verify automatic redirect
	await expect(page).toHaveURL(/\/profile$/);

	// Verify logged-in user
	await expect(page.getByText('Omid Test').first()).toBeVisible();

	// Verify profile navigation
	await expect(page.getByRole('button', { name: 'My Items' })).toBeVisible();

	await expect(page.getByRole('button', { name: 'Favorites' })).toBeVisible();

	await expect(
		page.getByRole('button', { name: 'Add New Item' }),
	).toBeVisible();

	await expect(
		page.getByRole('button', { name: 'Profile Settings' }),
	).toBeVisible();

	await expect(page.getByRole('button', { name: 'Activity' })).toBeVisible();
});
