import { test, expect } from '../../fixtures';

test.describe('SideMenu', () => {
    test.beforeEach(async ({ sideMenu }) => {
        await sideMenu.navigate('/');
    });

    test('MENU-01: should start with menu items visible @smoke @navigation', async ({ sideMenu }) => {
        await expect(sideMenu.menuItems).toBeVisible();
    });
    
    test('MENU-02: should hide menu items when closed @regression @navigation', async ({ sideMenu }) => {
        await sideMenu.closeSideMenu();
        await expect(sideMenu.menuItems).not.toBeVisible();
    });
    
    test('MENU-03: should show menu items when reopened @regression @navigation', async ({ sideMenu }) => {
        await sideMenu.closeSideMenu();
        await sideMenu.openSideMenu();
        await expect(sideMenu.menuItems).toBeVisible();
    });    
});