const { test, expect } = require('@playwright/test');

test('Login and checkout iPhone X', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Get the page title to verify we're on the right page
  await expect(page).toHaveTitle(/Rahul Shetty Academy/);

  // Fill in login credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');

  // Click the Sign In button
  await page.click('#signInBtn');

  // Wait for navigation after login - should go to shop page
  await page.waitForURL('**/angularpractice/shop', { timeout: 10000 });

  // Verify we're logged in by checking we're on the shop page
  await expect(page).toHaveURL(/angularpractice\/shop/);

  // Wait for products to load - wait for any product name to appear
  await page.waitForSelector('h4, .productName, .product-name', { timeout: 5000 });

  // Find and click on iPhone X - the product is likely in a card
  const allElements = await page.locator('h4, .productName, .product-name').all();
  let iPhoneXFound = false;

  for (const element of allElements) {
    const text = await element.textContent();
    if (text && text.includes('iPhone X')) {
      iPhoneXFound = true;
      // Find the parent container and then the add button
      const parentDiv = element.locator('xpath=ancestor::*[@class]');
      // Try to find add to cart button near this element
      const addBtns = await parentDiv.locator('button').all();
      if (addBtns.length > 0) {
        await addBtns[0].click();
      }
      break;
    }
  }

  expect(iPhoneXFound).toBe(true);

  // Wait a moment for the item to be added
  await page.waitForTimeout(800);

  // Navigate to cart - look for cart link or button
  const cartLink = page.locator('a[routerlink="/angularpractice/cart"], button:has-text("Cart"), a:has-text("Cart")').first();
  await cartLink.click();

  // Wait for cart page to load
  await page.waitForURL('**/cart', { timeout: 5000 });

  // Verify iPhone X is in the cart by checking product names
  const cartProductNames = await page.locator('.productName, .product-name, h4').all();
  let iPhoneXInCart = false;

  for (const item of cartProductNames) {
    const text = await item.textContent();
    if (text && text.includes('iPhone X')) {
      iPhoneXInCart = true;
      break;
    }
  }

  expect(iPhoneXInCart).toBe(true);

  // Click checkout button - try different selectors
  const checkoutBtn = page.locator('button:has-text("Checkout"), a:has-text("Proceed"), button:has-text("Proceed")').first();
  await checkoutBtn.click();

  // Wait for checkout page to load
  await page.waitForTimeout(1000);

  // Fill in checkout details if needed
  const nameField = page.locator('input[placeholder*="name"], input[name*="name"]').first();
  if (await nameField.isVisible({ timeout: 2000 }).catch(() => false)) {
    await nameField.fill('John Doe');
  }

  const emailField = page.locator('input[placeholder*="email"], input[name*="email"]').first();
  if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
    await emailField.fill('john@example.com');
  }

  // Wait a moment
  await page.waitForTimeout(500);

  // Click place order or finish checkout
  const placeOrderBtn = page.locator('button:has-text("Place Order"), button:has-text("Finish"), button:has-text("Purchase")').first();
  await placeOrderBtn.click();

  // Wait for confirmation
  await page.waitForTimeout(2000);

  // Verify success - look for confirmation page or message
  const successText = page.locator('text=/Thank|Success|Order|Confirmation|Purchase/').first();
  await expect(successText).toBeVisible({ timeout: 5000 });

  console.log('Test passed: iPhone X successfully added to cart and checkout completed!');
});
