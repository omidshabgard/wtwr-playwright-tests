const { test, expect } = require('@playwright/test');

test('user can add a todo item', async ({ page }) => {
	await page.goto('https://demo.playwright.dev/todomvc');

	const todoInput = page.getByPlaceholder('What needs to be done?');

	await todoInput.fill('Learn Playwright');
	await todoInput.press('Enter');

	await expect(page.getByText('Learn Playwright')).toBeVisible();
});
