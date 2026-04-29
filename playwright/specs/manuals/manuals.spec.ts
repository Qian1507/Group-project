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
    test('MANUALS-01: should render manuals from the API on load @smoke @manuals', async ({ manualsPage }) => {
        await expect(manualsPage.view).toBeVisible();
        await expect(manualsPage.heading).toBeVisible();
        await expect(manualsPage.searchInput).toBeVisible();
        await expect(manualsPage.items).toHaveCount(1);
        await expect(manualsPage.itemByBrand('Trek')).toBeVisible();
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

    test('MANUALS-03: should filter brands by search query (case-insensitive) @regression @manuals', async ({ page }) => {
        const manualsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/manuals') {
                await route.fulfill({
                    json: [
                        makeManual({ id: '1', brand: 'Trek', url: 'trek.pdf' }),
                        makeManual({ id: '2', brand: 'Atala', url: 'atala.pdf' }),
                        makeManual({ id: '3', brand: 'Giant', url: 'giant.pdf' }),
                    ],
                });
                return;
            }
            await route.fulfill({ status: 404 });
        });

        await expect(manualsPage.items).toHaveCount(3);

        await manualsPage.search('TRE');
        await expect(manualsPage.items).toHaveCount(1);
        await expect(manualsPage.itemByBrand('Trek')).toBeVisible();

        await manualsPage.search('xyz');
        await expect(manualsPage.items).toHaveCount(0);
    });

    test('MANUALS-04: should restore the full list when the search is cleared @regression @manuals', async ({ page }) => {
        const manualsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/manuals') {
                await route.fulfill({
                    json: [
                        makeManual({ id: '1', brand: 'Trek', url: 'trek.pdf' }),
                        makeManual({ id: '2', brand: 'Atala', url: 'atala.pdf' }),
                        makeManual({ id: '3', brand: 'Giant', url: 'giant.pdf' }),
                    ],
                });
                return;
            }
            await route.fulfill({ status: 404 });
        });

        await expect(manualsPage.items).toHaveCount(3);

        await manualsPage.search('trek');
        await expect(manualsPage.items).toHaveCount(1);
        await expect(manualsPage.itemByBrand('Atala')).not.toBeVisible();

        await manualsPage.clearSearch();
        await expect(manualsPage.items).toHaveCount(3);
        await expect(manualsPage.itemByBrand('Atala')).toBeVisible();
        await expect(manualsPage.itemByBrand('Giant')).toBeVisible();
    });

    test('MANUALS-05: should render empty list when the API returns no manuals @regression @manuals', async ({ page }) => {
        const manualsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/manuals') {
                await route.fulfill({ json: [] });
                return;
            }
            await route.fulfill({ status: 404 });
        });

        await expect(manualsPage.view).toBeVisible();
        await expect(manualsPage.groups).toHaveCount(0);
        await expect(manualsPage.items).toHaveCount(0);
    });

    test('MANUALS-06: should open the PDF in a new tab when a manual is clicked @regression @manuals', async ({ page }) => {
        let pdfRouteHitCount = 0;

        const manualsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/manuals') {
                await route.fulfill({
                    json: [makeManual({ id: '1', brand: 'Trek', url: 'trek.pdf' })],
                });
                return;
            }
            pdfRouteHitCount++;
            await route.fulfill({
                status: 200,
                contentType: 'application/pdf',
                body: Buffer.from('%PDF-1.4\n%EOF\n'),
            });
        });

        await expect(manualsPage.items).toHaveCount(1);

        await page.evaluate(() => {
            const originalOpen = window.open.bind(window);
            (window as any).__openedUrls = [];
            window.open = (url?: string | URL, target?: string, features?: string) => {
                (window as any).__openedUrls.push(String(url));
                return originalOpen(url, target, features);
            };
        });

        const [popup] = await Promise.all([
            page.waitForEvent('popup'),
            manualsPage.clickItem(0),
        ]);

        expect(pdfRouteHitCount).toBeGreaterThanOrEqual(1);
        await popup.close();
        const openedUrls = await page.evaluate(() => (window as any).__openedUrls as string[]);
        expect(openedUrls[0]).toMatch(/^blob:/);
    });
});
