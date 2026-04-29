import { test, expect } from '../../fixtures';

test.describe('SideMenu', () => {
    test('MENU-01: should collapse, reopen, and navigate to core sections @smoke @navigation', async ({ page, sideMenu }) => {
        await expect(sideMenu.primaryLinks).toHaveText([
            'NYHETER',
            'KAMPANJER',
            'BUTIKSSERVICE',
            'ORDERCENTRAL',
            'LEVERANTÖRER',
            'KONTAKTER',
            'SUPPORT',
        ]);

        await sideMenu.closeSideMenu();
        await expect(sideMenu.menuItems).not.toBeVisible();

        await sideMenu.openSideMenu();
        await expect(sideMenu.menuItems).toBeVisible();

        await sideMenu.link('BUTIKSSERVICE').click();
        await expect(page).toHaveURL(/\/service$/);
        await expect(page.getByRole('heading', { name: 'Handböcker' })).toBeVisible();

        await sideMenu.link('NYHETER').click();
        await expect(page).toHaveURL(/\/$/);
        await expect(page.getByTestId('news-card-title')).toHaveText('Testnyhet');
    });
});
