import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ManualsPage extends BasePage {
    get view() { return this.page.locator('.manuals-page'); }
    get heading() { return this.page.getByRole('heading', { name: 'Handböcker' }); }
    get searchInput() { return this.page.getByPlaceholder('search for manuals'); }
    get list() { return this.page.locator('.manuals-list'); }
    get groups() { return this.page.locator('.manual-group'); }
    get items() { return this.page.locator('.manual-li'); }

    group(letter: string): Locator {
        return this.groups.filter({ has: this.page.locator('.brand-first-letter', { hasText: `${letter}:` }) });
    }
    itemByBrand(brand: string): Locator {
        return this.items.filter({ hasText: brand });
    }

    async navigate() {
        await this.page.getByRole('link', { name: 'BUTIKSSERVICE' }).click();
    }
    async search(query: string) {
        await this.searchInput.fill(query);
    }
    async clearSearch() {
        await this.searchInput.fill('');
    }
    async clickItem(i: number) {
        await this.items.nth(i).click();
    }
}
