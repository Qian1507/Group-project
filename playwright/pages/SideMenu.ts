import { BasePage } from './BasePage';

export class SideMenu extends BasePage {
    private sideMenuOpen= this.page.getByRole('button', { name: 'Öppna meny' });
    private sideMenuClose= this.page.getByRole('button', { name: 'Stäng meny' });

    async openSideMenu() {
        await this.sideMenuOpen.click();
    }

    async closeSideMenu() {
        await this.sideMenuClose.click();
    }

    async areMenuItemsVisible() {
        return await this.page.getByText('TEST NEWS').isVisible();
    }
    
}