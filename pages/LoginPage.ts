import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage - Page Object Model for Login functionality
 * Extends BasePage for shared utilities
 */
export class LoginPage extends BasePage {
  // Locators
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly welcomeMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('[data-testid="email"]');
    this.passwordInput = page.locator('[data-testid="password"]');
    this.loginButton = page.locator('[data-testid="login-btn"]');
    this.errorMessage = page.locator('[data-testid="error-msg"]');
    this.welcomeMessage = page.locator('[data-testid="welcome-msg"]');
  }

  // Navigate to login page
  async goto(): Promise<void> {
    await this.page.goto('/login');
    await this.waitForPageLoad();
  }

  // Perform login action
  async login(email: string, password: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  // Verify successful login
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.welcomeMessage).toBeVisible();
  }

  // Verify error message
  async verifyErrorMessage(expectedMsg: string): Promise<void> {
    await expect(this.errorMessage).toHaveText(expectedMsg);
  }

  // Get current logged in user
  async getLoggedInUser(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }
}
