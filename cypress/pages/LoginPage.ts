import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/';

  login(username: string, password: string): void {
    this.typeIfPresent('username', username);
    this.typeIfPresent('password', password);
    this.byTestId('login-button').click();
  }
}
