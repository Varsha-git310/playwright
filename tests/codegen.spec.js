import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
  await page.locator('button').nth(2).click();
  await page.getByRole('button', { name: 'January 2026', exact: true }).click();
  await page.getByRole('button', { name: '›' }).click();
  await page.getByRole('button', { name: 'June' }).click();
  await page.getByRole('button', { name: '15 June' }).click();
});