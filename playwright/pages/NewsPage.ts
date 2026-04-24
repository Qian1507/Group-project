import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';


export class NewsPage extends BasePage {
    get view() { return this.page.getByTestId('news-view'); }
    get list() { return this.page.getByTestId('news-list'); }
    get cards() { return this.page.getByTestId('news-card'); }
    get emptyMessage() { return this.page.getByTestId('news-empty-message'); }
    get filterSelect() { return this.page.getByTestId('news-filter-select'); }
    get previousPage() { return this.page.getByTestId('news-pagination-previous'); }
    get nextPage() { return this.page.getByTestId('news-pagination-next'); }

    cardTitle(i: number): Locator {
        return this.cards.nth(i).getByTestId('news-card-title');
    }
    cardUnreadBadge(i: number): Locator {
        return this.cards.nth(i).getByTestId('news-card-unread-badge');
    }
    cardReadCheckbox(i: number): Locator {
        return this.cards.nth(i).getByRole('checkbox', { name: 'Markera som läst' });
    }
    cardReadMore(i: number): Locator {
        return this.cards.nth(i).getByRole('button', { name: 'Läs mer' });
    }

    get detailModal() { return this.page.getByTestId('news-detail-modal'); }
    get detailTitle() { return this.page.getByTestId('news-detail-title'); }
    get detailContent() { return this.page.getByTestId('news-detail-content'); }
    get detailClose() { return this.page.getByRole('button', { name: 'Stäng nyhet' }); }
    get detailPrevious() { return this.page.getByRole('button', { name: 'Föregående nyhet' }); }
    get detailNext() { return this.page.getByRole('button', { name: 'Nästa nyhet' }); }

    async openCardDetail(i: number) {
        await this.cardReadMore(i).click();
    }
    async closeDetail() {
        await this.detailClose.click();
    }
    async goToPreviousNews() {
        await this.detailPrevious.click();
    }
    async goToNextNews() {
        await this.detailNext.click();
    }
    async filterByDepartment(department: string) {
        await this.filterSelect.selectOption(department);
    }
    async goToNextPage() {
        await this.nextPage.click();
    }
    async goToPreviousPage() {
        await this.previousPage.click();
    }
    async toggleReadByIndex(i: number) {
        await this.cardReadCheckbox(i).click();
    }
}
