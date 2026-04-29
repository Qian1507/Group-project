import { Page, Route, Request } from '@playwright/test';
import { user } from '../testData/users';

const defaultNewsResponse = {
    items: [
        {
            id: 'default-news-1',
            title: 'Testnyhet',
            content: 'Testinnehall',
            date: '2026-04-22T10:00:00Z',
            author: 'Playwright',
            department: 'Butik',
            isRead: false,
            imageUrl: null,
        },
    ],
    page: 1,
    pageSize: 5,
    totalCount: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
};

const defaultManualsResponse = [
    {
        id: 'default-manual-1',
        brand: 'Trek',
        name: 'Trek Manual',
        url: 'trek.pdf',
    },
];

export async function setupDefaultApiMocks(page: Page): Promise<void> {
    await page.route('**/api/login', async (route, request) => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            json: { success: loginShouldSucceed(request) },
        });
    });

    await page.route('**/api/news**', async (route, request) => {
        const url = new URL(request.url());
        if (url.pathname === '/api/news/departments') {
            await route.fulfill({ json: ['Butik'] });
            return;
        }

        await route.fulfill({ json: defaultNewsResponse });
    });

    await page.route('**/api/manuals**', async (route, request) => {
        const url = new URL(request.url());
        if (url.pathname === '/api/manuals') {
            await route.fulfill({ json: defaultManualsResponse });
            return;
        }

        await route.fulfill({
            status: 200,
            contentType: 'application/pdf',
            body: Buffer.from('%PDF-1.4\n%EOF\n'),
        });
    });
}

function loginShouldSucceed(request: Request): boolean {
    const body = request.postDataJSON() as { email?: string; password?: string } | null;

    return body?.email === user.standard.email && body?.password === user.standard.password;
}
