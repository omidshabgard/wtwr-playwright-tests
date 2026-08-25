const { test, expect } = require('@playwright/test');

test('user can add a new clothing item', async ({ page }) => {
	test.setTimeout(60000);

	const itemName = `PW Hoodie ${Date.now().toString().slice(-6)}`;

	await page.goto('http://localhost:3000', {
		waitUntil: 'domcontentloaded',
	});

	// Login
	await page.getByText('LogIn').click();

	await page.getByLabel('Email').fill('omidtest@example.com');
	await page.getByLabel('Password').fill('Test1234');

	await page.getByRole('button', { name: 'Login' }).click();

	// Verify automatic redirect to profile
	await expect(page).toHaveURL(/\/profile$/);

	// Open Add New Item from sidebar
	await page.getByRole('button', { name: 'Add New Item' }).click();

	// Modal should open
	await expect(page.getByText('New garment')).toBeVisible();

	// Fill item name
	await page.getByLabel('Name').fill(itemName);

	// Fill image URL
	await page
		.getByLabel('Image')
		.fill('https://images.unsplash.com/photo-1556821840-3a63f95609a7');

	// Select cold weather
	await page.getByLabel('cold').check();

	await expect(page.getByLabel('cold')).toBeChecked();

	// Submit and wait for POST /items
	const [response] = await Promise.all([
		page.waitForResponse(
			(response) =>
				response.url().includes('/items') &&
				response.request().method() === 'POST',
		),
		page.getByRole('button', { name: 'Add garment' }).click(),
	]);

	console.log('POST /items status:', response.status());

	const responseBody = await response.text();

	console.log('POST /items response:', responseBody);

	// Verify backend accepted the item
	expect(response.ok()).toBeTruthy();

	console.log(`Attempted to create item: ${itemName}`);
});
