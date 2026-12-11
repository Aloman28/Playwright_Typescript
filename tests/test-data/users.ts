/**
 * Test data for SauceDemo (Swag Labs).
 * Credentials are the public demo accounts published on https://www.saucedemo.com/
 */
const DEMO_PASSWORD = 'secret_sauce';

export const users = {
  standard: {
    username: 'standard_user',
    password: DEMO_PASSWORD,
  },
  lockedOut: {
    username: 'locked_out_user',
    password: DEMO_PASSWORD,
  },
  problem: {
    username: 'problem_user',
    password: DEMO_PASSWORD,
  },
} as const;

export const urls = {
  login: '/',
  inventory: '/inventory.html',
} as const;

export const expectedText = {
  inventoryTitle: 'Products',
  appLogo: 'Swag Labs',
  lockedOutError: 'Epic sadface: Sorry, this user has been locked out.',
} as const;
