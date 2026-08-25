const { test, expect } = require('@playwright/test');

test('user can cancel logout and then log out successfully', async ({
	page,
}) => {
	test.setTimeout(60000);

	await page.goto('http://localhost:3000', {
		waitUntil: 'domcontentloaded',
	});

	// Login
	await page.getByText('LogIn').click();
	await page.getByLabel('Email').fill('omidtest@example.com');
	await page.getByLabel('Password').fill('Test1234');
	await page.getByRole('button', { name: 'Login' }).click();

	// Verify user lands on profile
	await expect(page).toHaveURL(/\/profile$/);

	// Open logout confirmation
	await page.getByRole('button', { name: 'Log out' }).click();

	// Verify confirmation modal
	await expect(
		page.getByText('Are you sure you want to log out?'),
	).toBeVisible();

	// Cancel logout
	await page.getByRole('button', { name: 'Cancel' }).click();

	// User should still be logged in and stay on profile
	await expect(page).toHaveURL(/\/profile$/);

	await expect(page.getByRole('button', { name: 'My Items' })).toBeVisible();

	// Open logout again
	await page.getByRole('button', { name: 'Log out' }).click();

	// Confirm logout
	await page.getByRole('button', { name: 'Yes, Log out' }).click();

	// User should return to main page
	await expect(page).toHaveURL('http://localhost:3000/');

	// Logged-out controls should appear
	await expect(page.getByText('LogIn')).toBeVisible();
	await expect(page.getByText('SignUp')).toBeVisible();

	// Logged-in profile controls should disappear
	await expect(
		page.getByRole('button', { name: 'My Items' }),
	).not.toBeVisible();
});
