import { test, expect } from '../../fixtures';
import { Page, Route, Request } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { NewsPage } from '../../pages/NewsPage';
import { user } from '../../testData/users';
// Import the real contract types so stubs fail to compile if the
// backend/frontend response shape changes (e.g. isRead renamed to read).
import type { NewsItem, PagedNewsResponse } from '../../../frontend/sportson-intranet/src/components/News/newsTypes';

const makeItem = (overrides: Partial<NewsItem> = {}): NewsItem => ({
    id: 'stub-1',
    title: 'Stubbad nyhet',
    content: 'Innehåll',
    date: '2026-04-22T10:00:00Z',
    author: 'Stub Author',
    department: 'Butik',
    isRead: false,
    ...overrides,
});

const pagedResponse = (items: NewsItem[], hasNextPage = false, hasPreviousPage = false): PagedNewsResponse => ({
    items,
    page: 1,
    pageSize: 5,
    totalCount: items.length,
    totalPages: 1,
    hasNextPage,
    hasPreviousPage,
});


async function stubbedLogin(
    page: Page,
    handler: (route: Route, request: Request) => Promise<void>,
): Promise<NewsPage> {
    await page.route('**/api/news**', handler);

    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
    page.once('dialog', dialog => dialog.accept());
    await loginPage.login(user.standard.email, user.standard.password);
    await expect(page).toHaveURL(/\/$/);

    return new NewsPage(page);
}

test.describe('News', () => {
    test('NEWS-01: should render news from the API on load @smoke @news', async ({ newsPage }) => {
        await expect(newsPage.view).toBeVisible();
        await expect(newsPage.cards).toHaveCount(1);
        await expect(newsPage.cardTitle(0)).toHaveText('Testnyhet');
        await expect(newsPage.cardUnreadBadge(0)).toHaveText('OLÄST');
    });

    test('NEWS-02: should open and close detail modal with selected news content @regression @news', async ({ page }) => {
        const selectedItem = makeItem({
            id: 'detail-1',
            title: 'Detaljerad nyhet',
            content: 'Hela nyhetstexten visas i detaljvyn',
        });
        const newsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/news/departments') {
                await route.fulfill({ json: [] });
                return;
            }
            await route.fulfill({ json: pagedResponse([selectedItem]) });
        });

        await newsPage.openCardDetail(0);
        await expect(newsPage.detailModal).toBeVisible();
        await expect(newsPage.detailTitle).toHaveText('Detaljerad nyhet');
        await expect(newsPage.detailContent).toHaveText('Hela nyhetstexten visas i detaljvyn');

        await newsPage.closeDetail();
        await expect(newsPage.detailModal).not.toBeVisible();
        await expect(newsPage.cardTitle(0)).toHaveText('Detaljerad nyhet');
    });

    test('NEWS-04: should toggle unread badge when checkbox is clicked @regression @news', async ({ page }) => {
        const newsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/news/departments') {
                await route.fulfill({ json: [] });
                return;
            }
            await route.fulfill({ json: pagedResponse([makeItem({ isRead: false })]) });
        });

        await expect(newsPage.cardUnreadBadge(0)).toBeVisible();
        await newsPage.toggleReadByIndex(0);
        await expect(newsPage.cardUnreadBadge(0)).not.toBeVisible();
    });

    test('NEWS-05: should show empty message when filtered department has no news @regression @news', async ({ page }) => {
        const defaultItem = makeItem({ id: 'default-1', department: 'Lager' });
        const newsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/news/departments') {
                await route.fulfill({ json: ['Butik', 'Lager'] });
                return;
            }
            const department = url.searchParams.get('department');
            if (department === 'Butik') {
                await route.fulfill({ json: pagedResponse([]) });
                return;
            }
            await route.fulfill({ json: pagedResponse([defaultItem]) });
        });

        await expect(newsPage.cards).toHaveCount(1);
        await newsPage.filterByDepartment('Butik');
        await expect(newsPage.emptyMessage).toBeVisible();
        await expect(newsPage.cards).toHaveCount(0);
    });

    test('NEWS-06: should paginate forward and back @regression @news', async ({ page }) => {
        const pageOneItem = makeItem({ id: 'p1', title: 'Sida ett nyhet' });
        const pageTwoItem = makeItem({ id: 'p2', title: 'Sida två nyhet' });
        const newsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/news/departments') {
                await route.fulfill({ json: [] });
                return;
            }
            const pageParam = url.searchParams.get('page');
            if (pageParam === '2') {
                await route.fulfill({ json: pagedResponse([pageTwoItem], false, true) });
                return;
            }
            await route.fulfill({ json: pagedResponse([pageOneItem], true, false) });
        });

        await expect(newsPage.cardTitle(0)).toHaveText('Sida ett nyhet');
        await newsPage.goToNextPage();
        await expect(newsPage.cardTitle(0)).toHaveText('Sida två nyhet');
        await newsPage.goToPreviousPage();
        await expect(newsPage.cardTitle(0)).toHaveText('Sida ett nyhet');
    });

    test('NEWS-07: should navigate between news in detail modal @regression @news', async ({ page }) => {
        const first = makeItem({ id: 'a', title: 'Första nyhet' });
        const middle = makeItem({ id: 'b', title: 'Mellan nyhet' });
        const last = makeItem({ id: 'c', title: 'Sista nyhet' });
        const newsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/news/departments') {
                await route.fulfill({ json: [] });
                return;
            }
            await route.fulfill({ json: pagedResponse([first, middle, last]) });
        });

        await newsPage.openCardDetail(0);
        await expect(newsPage.detailTitle).toHaveText('Första nyhet');
        await expect(newsPage.detailPrevious).toBeDisabled();
        await expect(newsPage.detailNext).toBeEnabled();

        await newsPage.goToNextNews();
        await expect(newsPage.detailTitle).toHaveText('Mellan nyhet');
        await expect(newsPage.detailPrevious).toBeEnabled();
        await expect(newsPage.detailNext).toBeEnabled();

        await newsPage.goToNextNews();
        await expect(newsPage.detailTitle).toHaveText('Sista nyhet');
        await expect(newsPage.detailNext).toBeDisabled();

        await newsPage.goToPreviousNews();
        await expect(newsPage.detailTitle).toHaveText('Mellan nyhet');
    });

    test('NEWS-08: should reset to page 1 when department filter changes @regression @news', async ({ page }) => {
        const pageOneItem = makeItem({ id: 'p1', title: 'Sida ett nyhet', department: 'Lager' });
        const pageTwoItem = makeItem({ id: 'p2', title: 'Sida två nyhet', department: 'Lager' });
        const butikItem = makeItem({ id: 'b1', title: 'Butik nyhet', department: 'Butik' });
        const newsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/news/departments') {
                await route.fulfill({ json: ['Butik', 'Lager'] });
                return;
            }
            const pageParam = url.searchParams.get('page');
            const department = url.searchParams.get('department');
            if (department === 'Butik') {
                await route.fulfill({ json: pagedResponse([butikItem]) });
                return;
            }
            if (pageParam === '2') {
                await route.fulfill({ json: pagedResponse([pageTwoItem], false, true) });
                return;
            }
            await route.fulfill({ json: pagedResponse([pageOneItem], true, false) });
        });

        await expect(newsPage.cardTitle(0)).toHaveText('Sida ett nyhet');
        await newsPage.goToNextPage();
        await expect(newsPage.cardTitle(0)).toHaveText('Sida två nyhet');

        await newsPage.filterByDepartment('Butik');
        await expect(newsPage.cardTitle(0)).toHaveText('Butik nyhet');
        await expect(newsPage.previousPage).toBeDisabled();
    });

    test('NEWS-10: should show empty state when news API fails @regression @news', async ({ page }) => {
        const newsPage = await stubbedLogin(page, async (route, request) => {
            const url = new URL(request.url());
            if (url.pathname === '/api/news/departments') {
                await route.fulfill({ json: [] });
                return;
            }
            await route.fulfill({ status: 500, body: 'Internal Server Error' });
        });

        await expect(newsPage.emptyMessage).toBeVisible();
        await expect(newsPage.cards).toHaveCount(0);
        await expect(newsPage.previousPage).toBeDisabled();
        await expect(newsPage.nextPage).toBeDisabled();
    });
});
