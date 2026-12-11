/**
 * Test data for SauceDemo (Swag Labs).
 * Credentials are the public demo accounts published on https://www.saucedemo.com/
 */
export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
} as const;

export const urls = {
  login: '/',
  inventory: '/inventory.html',
} as const;

export const expectedText = {
  inventoryTitle: 'Products',
  appLogo: 'Swag Labs',
} as const;
