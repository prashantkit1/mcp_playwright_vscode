const { test, expect } = require('@playwright/test');

test('navigate to Amazon homepage', async ({ page }) => {
  await page.goto('https://www.amazon.com');

  // Verify the page loaded successfully
  await expect(page).toHaveTitle(/Amazon/);
  
  // Check that the Amazon logo/search bar is visible
  await expect(page.locator('[aria-label="Amazon"]')).toBeVisible();
});
