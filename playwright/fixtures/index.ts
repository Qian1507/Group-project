import { test as base, expect } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { SideMenu } from '../pages/SideMenu';

type Pages =  {
    loginPage: LoginPage;
    sideMenu: SideMenu;
};

export const test = base.extend<Pages>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    sideMenu: async ({page}, use) => {
        await use(new SideMenu(page));
    },
});

export { expect };