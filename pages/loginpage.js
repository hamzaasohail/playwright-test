import { expect } from '@playwright/test';

export class LoginPage {

    constructor(page) {
        this.page = page;

        this.emailTextbox = page.getByRole('textbox', { name: 'Email' });
        this.passwordTextbox = page.getByRole('textbox', { name: 'Password' });
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
    }

    // Navigate to Login Page
    async navigate() {
        await this.page.goto('https://debtshield-staging.lovable.app/login');
    }

    // Enter Email
    async enterEmail(email) {
        await this.emailTextbox.fill(email);
    }

    // Enter Password
    async enterPassword(password) {
        await this.passwordTextbox.fill(password);
    }

    // Click Sign In
    async clickSignIn() {
        await this.signInButton.click();
    }

    // Complete Login
    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickSignIn();
    }

    // Verify Login
    async verifyLoginSuccess() {
        await expect(this.page).not.toHaveURL(/login/);
    }
}