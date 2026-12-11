import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;
  readonly productImages: Locator;
  readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.inventoryList = page.getByTestId('inventory-list');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.productImages = this.inventoryItems.locator('img');
    this.shoppingCartLink = page.getByTestId('shopping-cart-link');
  }

  /** Returns the `src` of every product image on the page. */
  async getProductImageSources(): Promise<string[]> {
    return this.productImages.evaluateAll((imgs) =>
      imgs.map((img) => img.getAttribute('src') ?? ''),
    );
  }
}
