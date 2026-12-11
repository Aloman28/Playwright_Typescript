import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { users, urls, expectedText } from './test-data/users';

test.describe('Login', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test.describe('standard_user', () => {
    test('can log in and lands on the Products page', async ({ page }) => {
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

  test.describe('locked_out_user', () => {
    test('cannot log in and sees the locked-out error', async ({ page }) => {
      await test.step('Log in with locked_out_user credentials', async () => {
        await loginPage.login(users.lockedOut.username, users.lockedOut.password);
      });

      await test.step('Verify the locked-out error is shown', async () => {
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toHaveText(expectedText.lockedOutError);
      });

      await test.step('Verify the user stays on the login page', async () => {
        await expect(page).not.toHaveURL(new RegExp(`${urls.inventory}$`));
        await expect(loginPage.loginButton).toBeVisible();
        await expect(inventoryPage.inventoryList).toBeHidden();
      });
    });

    test('can dismiss the locked-out error message', async () => {
      await test.step('Log in with locked_out_user credentials', async () => {
        await loginPage.login(users.lockedOut.username, users.lockedOut.password);
        await expect(loginPage.errorMessage).toBeVisible();
      });

      await test.step('Close the error and verify it disappears', async () => {
        await loginPage.dismissError();
        await expect(loginPage.errorMessage).toBeHidden();
      });
    });
  });

  test.describe('problem_user', () => {
    test('can log in and lands on the Products page', async ({ page }) => {
      await test.step('Log in with problem_user credentials', async () => {
        await loginPage.login(users.problem.username, users.problem.password);
      });

      await test.step('Verify the user is redirected to the inventory page', async () => {
        await expect(page).toHaveURL(new RegExp(`${urls.inventory}$`));
        await expect(inventoryPage.pageTitle).toHaveText(expectedText.inventoryTitle);
        await expect(inventoryPage.inventoryList).toBeVisible();
        await expect(inventoryPage.inventoryItems.first()).toBeVisible();
        await expect(loginPage.errorMessage).toBeHidden();
      });
    });

    test('shows a different image for each product', async () => {
      // problem_user is designed with a known defect: every product shows the same image.
      // test.fail() marks this as an expected failure, so the suite stays green while the
      // defect exists, and Playwright flags it if the defect is ever fixed.
      test.fail(true, 'Known defect: problem_user sees the same image for every product');

      await test.step('Log in with problem_user credentials', async () => {
        await loginPage.login(users.problem.username, users.problem.password);
        await expect(inventoryPage.inventoryItems.first()).toBeVisible();
      });

      await test.step('Verify every product image is unique', async () => {
        const imageSources = await inventoryPage.getProductImageSources();
        expect(imageSources.length).toBeGreaterThan(0);
        expect(new Set(imageSources).size, `Image sources: ${imageSources.join(', ')}`).toBe(
          imageSources.length,
        );
      });
    });
  });
});
