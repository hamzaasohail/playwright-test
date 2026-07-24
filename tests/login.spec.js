import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { loginData } from '../data/loginData';

test('Valid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        loginData.email,
        loginData.password
    );

    await loginPage.verifyLoginSuccess();

});