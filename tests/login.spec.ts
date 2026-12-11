import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { users, urls, expectedText } from './test-data/users';

test.describe('Login', () => {
  test('standard_user can log in and lands on the Products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await test.step('Open the login page', async () => {
      await loginPage.goto();
      await expect(loginPage.loginButton).toBeVisible();
    });

    await test.step('Log in with valid standard_user credentials', async () => {
      await loginPage.login(users.standard.username, users.standard.password);
    });

    await test.step('Verify the user is redirected to the inventory page', async () => {
      await expect(page).toHaveURL(new RegExp(`${urls.inventory}$`));
      await expect(inventoryPage.pageTitle).toHaveText(expectedText.inventoryTitle);
      await expect(inventoryPage.inventoryList).toBeVisible();
      await expect(inventoryPage.inventoryItems.first()).toBeVisible();
      await expect(inventoryPage.shoppingCartLink).toBeVisible();
      await expect(loginPage.errorMessage).toBeHidden();
    });
  });
});
