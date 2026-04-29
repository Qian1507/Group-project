import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { user } from '../testData/users';
import { setupDefaultApiMocks } from './apiMocks';

setup('authenticate as employee', async ({ page }) => {
    await setupDefaultApiMocks(page);

    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');

    page.once('dialog', dialog => dialog.accept());
    await loginPage.login(user.standard.email, user.standard.password);

    await expect(page).toHaveURL(/\/$/);
});
