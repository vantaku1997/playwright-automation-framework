import { Page, Locator } from '@playwright/test';

/**
 * BasePage - Parent class for all Page Object Models
 * Contains reusable methods shared across all pages
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to a URL
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  // Wait for page to fully load
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  // Get page title
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  // Click an element
  async clickElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  // Fill input field
  async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(value);
  }

  // Get text from element
  async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent()) || '';
  }

  // Check if element is visible
  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  // Take a screenshot
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `reports/${name}.png`, fullPage: true });
  }
}
