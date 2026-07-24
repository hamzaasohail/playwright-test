import { expect } from '@playwright/test';

export class LogoutPage {

    constructor(page) {
        this.page = page;

        this.logoutButton = page.getByRole('button', { name: 'Log out' });
    }

    // Logout
    async logout() {
        await this.logoutButton.click();
    }

    // Verify Logout
    async verifyLogoutSuccess() {
        await expect(this.page).toHaveURL(/auth\/login/);
    }
}