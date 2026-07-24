import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { LogoutPage } from '../pages/logoutPage';
import { loginData } from '../data/loginData';

test('Logout Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const logoutPage = new LogoutPage(page);

    // Login
    await loginPage.navigate();
    await loginPage.login(
        loginData.email,
        loginData.password
    );
    await loginPage.verifyLoginSuccess();

    // Logout
    await logoutPage.logout();

    // Verify Logout
    await logoutPage.verifyLogoutSuccess();

});