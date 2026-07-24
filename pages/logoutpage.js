import { expect } from '@playwright/test';

export class LogoutPage {

    constructor(page) {
        this.page = page;

        this.logoutButton = page.getByRole('button', { name: 'Log out' });
    }

    async logout() {
        await this.logoutButton.click();
    }

    async verifyLogoutSuccess() {
        await expect(this.page).toHaveURL(/login/);
    }

}