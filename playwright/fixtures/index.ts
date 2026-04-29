import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SideMenu } from '../pages/SideMenu';
import { NewsPage } from '../pages/NewsPage';
import { ManualsPage } from '../pages/ManualsPage';
import { user } from '../testData/users';
import { setupDefaultApiMocks } from './apiMocks';

type Pages = {
    loginPage: LoginPage;
    sideMenu: SideMenu;
    newsPage: NewsPage;
    manualsPage: ManualsPage;
    authenticatedPage: Page;
};

export const test = base.extend<Pages>({
    page: async ({ page }, use) => {
        await setupDefaultApiMocks(page);
        await use(page);
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    authenticatedPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate('/');
        page.once('dialog', dialog => dialog.accept());
        await loginPage.login(user.standard.email, user.standard.password);
        await expect(page).toHaveURL(/\/$/);
        await use(page);
    },
    sideMenu: async ({ authenticatedPage }, use) => {
        await use(new SideMenu(authenticatedPage));
    },
    newsPage: async ({ authenticatedPage }, use) => {
        await use(new NewsPage(authenticatedPage));
    },
    manualsPage: async ({ authenticatedPage }, use) => {
        const manualsPage = new ManualsPage(authenticatedPage);
        await manualsPage.navigate();
        await use(manualsPage);
    },
});

export { expect };
