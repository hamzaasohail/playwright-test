import { test, expect } from '@playwright/test';

test('Valid Login', async ({ page }) => {

  // Open the login page
  await page.goto('https://app.aiora.world/auth/login');

  // Enter email
  await page.getByRole('textbox', { name: 'Email' })
    .fill('hmalik633@gmail.com');

  // Enter password
  await page.getByRole('textbox', { name: 'Password' })
    .fill('test1234');

  // Click the Login button
  await page.getByRole('button', { name: 'Log in' })
    .click();

  // Verify login was successful
  await expect(page).not.toHaveURL(/auth\/login/);

});