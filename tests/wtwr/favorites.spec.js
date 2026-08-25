const { test, expect } = require('@playwright/test');

test('user can like an item and see it in Favorites', async ({ page }) => {
	test.setTimeout(60000);

	// Open app
	await page.goto('http://localhost:3000', {
		waitUntil: 'domcontentloaded',
	});

	// Login
	await page.getByText('LogIn').click();
	await page.getByLabel('Email').fill('omidtest@example.com');
	await page.getByLabel('Password').fill('Test1234');
	await page.getByRole('button', { name: 'Login' }).click();

	// Verify profile
	await expect(page).toHaveURL(/\/profile$/);

	// Go to My Items
	await page.getByRole('button', { name: 'My Items' }).click();

	// Grab first card
	const firstCard = page.locator('.profile-cards__list .card').first();

	await expect(firstCard).toBeVisible();

	// Remember item name
	const itemName = await firstCard.locator('.card__name').textContent();

	console.log(`Testing favorite item: ${itemName}`);

	// Get heart icon
	const heart = firstCard.locator('.like__icon');

	// If already liked, unlike first so we start clean
	if ((await heart.getAttribute('alt')) === 'Liked') {
		await heart.click();
		await expect(heart).toHaveAttribute('alt', 'Not liked');
	}

	// Like item
	await heart.click();

	await expect(heart).toHaveAttribute('alt', 'Liked');

	// Open Favorites
	await page.getByRole('button', { name: 'Favorites' }).click();

	await expect(page.getByText('Favorites').first()).toBeVisible();

	// Verify liked item appears
	await expect(
		page.locator('.profile-cards__list .card', {
			hasText: itemName,
		}),
	).toBeVisible();

	// Unlike it from Favorites
	const favoriteCard = page.locator('.profile-cards__list .card', {
		hasText: itemName,
	});

	await favoriteCard.locator('.like__icon').click();

	// Item should disappear from Favorites
	await expect(favoriteCard).not.toBeVisible();
});
