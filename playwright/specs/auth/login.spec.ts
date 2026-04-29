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

        await expect(page).toHaveURL(/\/$/);
        await expect(page.getByTestId('news-card-title')).toHaveText('Testnyhet');
    });

    test('AUTH-02: should show error on invalid credentials @regression @auth', async ({ loginPage, page }) => {
        await loginPage.login('wrong@email.com', 'wrongpassword');
        await expect(page).toHaveURL(/\/login$/);
        await expect(page.locator('.login-fail')).toHaveText('Wrong email or password');
    });
});
