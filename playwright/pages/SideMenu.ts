import { BasePage } from './BasePage';

export class SideMenu extends BasePage {
    private sideMenuOpen = this.page.locator('.side-menu.closed .menu-toggle-button');
    private sideMenuClose = this.page.getByRole('button', { name: /STÄNG MENY/i });

    async openSideMenu() {
        await this.sideMenuOpen.click();
    }

    async closeSideMenu() {
        await this.sideMenuClose.click();
    }

    get menuItems() {
        return this.page.getByRole('link', { name: 'NYHETER', exact: true });
    }

    get primaryLinks() {
        return this.page.locator('.side-menu-ul a');
    }

    link(name: string) {
        return this.page.getByRole('link', { name, exact: true });
    }
}
