import { expect } from '@playwright/test';

export class LoginPage {

    constructor(page) {
        this.page = page;

        this.emailTextbox = page.getByRole('textbox', { name: 'Email' });
        this.passwordTextbox = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Log in' });
    }

    async navigate() {
        await this.page.goto('https://app.aiora.world/auth/login');
    }

    async enterEmail(email) {
        await this.emailTextbox.fill(email);
    }

    async enterPassword(password) {
        await this.passwordTextbox.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async verifyLoginSuccess() {
        await expect(this.page).not.toHaveURL(/auth\/login/);
    }

}