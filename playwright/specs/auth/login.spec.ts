import { test, expect } from '../../fixtures';
import { user } from '../../testData/users';

test.describe('Login', () => {
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigate('/');
    });

    test('AUTH-01: should login successfully @smoke @auth', async ({ loginPage, page }) => {
        const dialogPromise = page.waitForEvent('dialog');
        await loginPage.login(user.standard.email, user.standard.password);
        const dialog = await dialogPromise;
        expect(dialog.message()).toBe('User logged in successfully');
        await dialog.accept();
    });

    test('AUTH-02: should show error on invalid credentials @regression @auth', async ({ loginPage, page }) => {
        await loginPage.login('wrong@email.com', 'wrongpassword');
        const errorMessage = page.locator('.login-fail');
        await expect(errorMessage).toBeVisible();
    });
});
