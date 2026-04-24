import { test as setup, expect } from '@playwright/test';
import path from 'node:path';
import { LoginPage } from '../pages/LoginPage';
import { user } from '../testData/users';

const employeeStorageState = path.resolve(__dirname, 'employee.storageState.json');

setup('authenticate as employee', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');

    page.once('dialog', dialog => dialog.accept());
    await loginPage.login(user.standard.email, user.standard.password);

    await expect(page).toHaveURL(/\/$/);

    await page.context().storageState({ path: employeeStorageState });
});
