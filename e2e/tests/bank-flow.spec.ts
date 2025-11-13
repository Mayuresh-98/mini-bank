import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test('should navigate to dashboard after valid login', async ({ page }) => {
    await page.goto('http://localhost:4200');

    // Login
    await page.fill('input[placeholder="Enter PIN"]', '1234');
    await page.click('button:has-text("Login")');

    // Check navigation
    await expect(page).toHaveURL(/dashboard/);

    // Target the dashboard header specifically
    await expect(page.locator('.dashboard h2')).toContainText('Welcome');
  });

  test('should show error for invalid PIN', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await page.fill('input[placeholder="Enter PIN"]', '0000');
    await page.click('button:has-text("Login")');
    await expect(page.locator('.error')).toContainText('Invalid');
  });
});

test.describe('Mini Bank E2E Flow', () => {

  test('should allow login and show dashboard', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await page.fill('input[placeholder="Enter PIN"]', '1234');
    await page.click('button:has-text("Login")');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('.dashboard h2')).toContainText('Welcome');
  });

  test('should perform deposit operation', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await page.fill('input[placeholder="Enter PIN"]', '1234');
    await page.click('button:has-text("Login")');
    await page.click('button:has-text("Go to Operations")');
    await expect(page).toHaveURL(/operations/);

    // Deposit operation
    await page.fill('input[placeholder="Enter amount"]', '500');
    await page.click('button:has-text("Deposit")');
    await expect(page.locator('.msg')).toContainText('Deposit');
  });

  test('should perform withdraw operation', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await page.fill('input[placeholder="Enter PIN"]', '1234');
    await page.click('button:has-text("Login")');
    await page.click('button:has-text("Go to Operations")');
    await expect(page).toHaveURL(/operations/);

    // Withdraw operation
    await page.fill('input[placeholder="Enter amount"]', '200');
    await page.click('button:has-text("Withdraw")');
    await expect(page.locator('.msg')).toContainText('Withdraw');
  });

  test('should show error for invalid amount', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await page.fill('input[placeholder="Enter PIN"]', '1234');
    await page.click('button:has-text("Login")');
    await page.click('button:has-text("Go to Operations")');

    // Invalid input (empty or negative)
    await page.fill('input[placeholder="Enter amount"]', '-100');
    await page.click('button:has-text("Deposit")');
    await expect(page.locator('.msg')).toContainText('valid amount');
  });

  test('should logout successfully', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await page.fill('input[placeholder="Enter PIN"]', '1234');
    await page.click('button:has-text("Login")');
    await expect(page).toHaveURL(/dashboard/);

    await page.click('button:has-text("Logout")');
    await expect(page).toHaveURL('/');
    await expect(page.locator('.login-container h2')).toContainText('Enter PIN');
  });
});
