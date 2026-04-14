import { test, expect } from '../../fixtures';

test.describe('SideMenu', () => {
    test.beforeEach(async ({ sideMenu }) => {
        await sideMenu.navigate('/');
    });

    test('should start with menu items visible @smoke @navigation', async ({ sideMenu }) => {
        expect(await sideMenu.areMenuItemsVisible()).toBe(true);
    });
    
    test('should hide menu items when closed @regression @navigation', async ({ sideMenu }) => {
        await sideMenu.closeSideMenu();
        expect(await sideMenu.areMenuItemsVisible()).toBe(false);
    });
    
    test('should show menu items when reopened @regression @navigation', async ({ sideMenu }) => {
        await sideMenu.closeSideMenu();
        await sideMenu.openSideMenu();
        expect(await sideMenu.areMenuItemsVisible()).toBe(true);
    });    
});