import { expect } from '@playwright/test';

export class LogoutPage {

    constructor(page) {
        this.page = page;

        // Replace these locators with the correct ones
        this.profileMenu = page.getByRole('button', { name: 'Profile' });
        this.logoutButton = page.getByRole('button', { name: 'Log out' });
    }

    async logout() {
        await this.profileMenu.click();
        await this.logoutButton.click();
    }

    async verifyLogoutSuccess() {
        await expect(this.page).toHaveURL(/auth\/login/);
    }
}