import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SideMenu } from '../pages/SideMenu';
import { NewsPage } from '../pages/NewsPage';
import { user } from '../testData/users';

type Pages = {
    loginPage: LoginPage;
    sideMenu: SideMenu;
    newsPage: NewsPage;
    authenticatedPage: Page;
};

export const test = base.extend<Pages>({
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
});

export { expect };
