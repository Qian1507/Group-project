import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    private emailInput = this.page.getByPlaceholder('user@sportson.se');
    private passwordInput = this.page.getByPlaceholder('password');
    private loginButton = this.page.getByRole('button', { name: 'Logga in' });

    async login(username: string, password: string) {
        await this.emailInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}