import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { loginData } from '../data/loginData';

test('Valid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.enterEmail(loginData.email);

    await loginPage.enterPassword(loginData.password);

    await loginPage.clickLogin();

    await loginPage.verifyLoginSuccess();

});