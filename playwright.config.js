const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
	timeout: 60000,

	reporter: [
		['list'],
		['html', { outputFolder: 'playwright-report', open: 'never' }],
	],

	use: {
		headless: true,
	},
});
