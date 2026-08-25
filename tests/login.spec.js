const { test, expect } = require('@playwright/test');


test('user can log in to SauceDemo', async ({ page }) => {
	await page.goto('https://www.saucedemo.com');

	const usernameInput = page.getByPlaceholder('Username');
	const passwordInput = page.getByPlaceholder('Password');
	const loginButton = page.getByRole('button', { name: 'Login' });

	await usernameInput.fill('standard_user');
	await passwordInput.fill('secret_sauce');
	await loginButton.click();

	await expect(page.getByText('Products')).toBeVisible();
});
