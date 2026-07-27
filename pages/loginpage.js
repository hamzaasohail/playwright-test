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
        await this.page.goto('https://debtshield-staging.lovable.app/login', {
            waitUntil: 'networkidle',
        });

        await expect(this.page).toHaveURL(/login/);
    }

    // Complete Login
    async login(email, password) {
        await this.emailTextbox.fill(email);
        await this.passwordTextbox.fill(password);

        await Promise.all([
            this.page.waitForLoadState('networkidle'),
            this.signInButton.click(),
        ]);
    }

    // Verify Login
    async verifyLoginSuccess() {
        // Replace 'dashboard' with your application's landing page
        await expect(this.page).toHaveURL(/dashboard/, {
            timeout: 15000,
        });
    }
}
