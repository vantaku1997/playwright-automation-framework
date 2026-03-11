import { Page } from '@playwright/test';

/**
 * Test Helper Utilities
 * Reusable functions shared across test files
 */

// Generate random email for test data
export const generateRandomEmail = (): string => {
  const timestamp = Date.now();
  return `testuser_${timestamp}@automation.com`;
};

// Generate random string
export const generateRandomString = (length: number = 8): string => {
  return Math.random().toString(36).substring(2, length + 2);
};

// Wait for specific duration (use sparingly)
export const waitFor = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Scroll to bottom of page
export const scrollToBottom = async (page: Page): Promise<void> => {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
};

// Format date for test reports
export const formatDate = (date: Date = new Date()): string => {
  return date.toISOString().split('T')[0];
};

// Extract token from response headers
export const extractAuthToken = (headers: { [key: string]: string }): string => {
  return headers['authorization']?.replace('Bearer ', '') || '';
};

// Validate email format
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Log test step clearly
export const logStep = (step: string): void => {
  console.log(`\n🔹 STEP: ${step}`);
};
