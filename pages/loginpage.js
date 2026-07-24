import { expect } from '@playwright/test';

export class LoginPage {

    constructor(page) {
        this.page = page;

        this.emailTextbox = page.getByRole('textbox', { name: 'Email' });
        this.passwordTextbox = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Log in' });
    }

    // Open Login Page
    async navigate() {
        await this.page.goto('https://app.aiora.world/auth/login');
    }

    // Enter Email
    async enterEmail(email) {
        await this.emailTextbox.fill(email);
    }

    // Enter Password
    async enterPassword(password) {
        await this.passwordTextbox.fill(password);
    }

    // Click Login Button
    async clickLogin() {
        await this.loginButton.click();
    }

    // Complete Login
    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    // Verify Login
    async verifyLoginSuccess() {
        await expect(this.page).not.toHaveURL(/auth\/login/);
    }
}