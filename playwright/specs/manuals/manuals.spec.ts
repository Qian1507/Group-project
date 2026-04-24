import { test, expect } from '../../fixtures';
import { Page, Route, Request } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ManualsPage } from '../../pages/ManualsPage';
import { user } from '../../testData/users';

type Manual = { id: string; brand: string; name: string; url: string };

const makeManual = (overrides: Partial<Manual> = {}): Manual => ({
    id: 'stub-1',
    brand: 'Stub Brand',
    name: 'Stub Manual',
    url: 'stub.pdf',
    ...overrides,
});

async function stubbedLogin(
    page: Page,
    handler: (route: Route, request: Request) => Promise<void>,
): Promise<ManualsPage> {
    await page.route('**/api/manuals**', handler);

    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    page.once('dialog', dialog => dialog.accept());
    await loginPage.login(user.standard.email, user.standard.password);
    await expect(page).toHaveURL(/\/$/);

    const manualsPage = new ManualsPage(page);
    await manualsPage.navigate();
    return manualsPage;
}

test.describe('Manuals', () => {
    test('MANUALS-01: should show manuals list on load @smoke @manuals', async ({ manualsPage }) => {
        await expect(manualsPage.view).toBeVisible();
        await expect(manualsPage.heading).toBeVisible();
        await expect(manualsPage.searchInput).toBeVisible();
        await expect(manualsPage.list).toBeVisible();
        await expect(manualsPage.items.first()).toBeVisible();
    });

    test('MANUALS-02: should group brands by first letter in alphabetical order @regression @manuals', async ({ page }) => {
        const manualsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/manuals') {
                await route.fulfill({
                    json: [
                        makeManual({ id: '1', brand: 'Zebra', url: 'zebra.pdf' }),
                        makeManual({ id: '2', brand: 'Apple', url: 'apple.pdf' }),
                        makeManual({ id: '3', brand: 'Moose', url: 'moose.pdf' }),
                        makeManual({ id: '4', brand: 'Atala', url: 'atala.pdf' }),
                    ],
                });
                return;
            }
            await route.fulfill({ status: 404 });
        });

        await expect(manualsPage.groups).toHaveCount(3);

        const letters = await manualsPage.groups.locator('.brand-first-letter').allTextContents();
        expect(letters).toEqual(['A:', 'M:', 'Z:']);

        const aGroupItems = await manualsPage.group('A').locator('.manual-li').allTextContents();
        expect(aGroupItems).toEqual(['Apple', 'Atala']);
    });
});
