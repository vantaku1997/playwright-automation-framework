import { test, expect } from '@playwright/test';

/**
 * E2E Tests — UI Smoke Tests
 * Uses https://www.saucedemo.com — a free demo site for automation practice
 */

test.describe('E2E — Login & Dashboard Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Swag Labs/);
    console.log('✅ Page title verified');
  });

  test('Login form elements are visible', async ({ page }) => {
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    console.log('✅ All login form elements visible');
  });

  test('Successful login with valid credentials', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
    console.log('✅ Login successful, redirected to inventory page');
  });

  test('Login fails with invalid credentials', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('wrong_user');
    await page.locator('[data-test="password"]').fill('wrong_pass');
    await page.locator('[data-test="login-button"]').click();

    const errorMsg = page.locator('[data-test="error"]');
    await expect(errorMsg).toBeVisible();
    console.log('✅ Error message displayed for invalid credentials');
  });

  test('Products page displays items after login', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verify products are displayed
    const products = page.locator('.inventory_item');
    await expect(products).toHaveCount(6);
    console.log('✅ 6 products displayed on inventory page');
  });

  test('Add item to cart', async ({ page }) => {
    // Login
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add first item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Verify cart badge shows 1
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
    console.log('✅ Item added to cart successfully');
  });

  test('Logout works correctly', async ({ page }) => {
    // Login first
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Open menu and logout
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('[data-test="logout-sidebar-link"]').click();

    // Verify redirected to login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    console.log('✅ Logout successful');
  });
});
