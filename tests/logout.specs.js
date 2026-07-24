import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { LogoutPage } from '../pages/logoutPage';
import { loginData } from '../data/loginData';

test('Logout', async ({ page }) => {

    // Login
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
        loginData.email,
        loginData.password
    );

    await loginPage.verifyLoginSuccess();

    // Logout
    const logoutPage = new LogoutPage(page);

    await logoutPage.logout();

    await logoutPage.verifyLogoutSuccess();

});