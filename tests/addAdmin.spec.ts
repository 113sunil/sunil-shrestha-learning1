import { test, expect } from '@playwright/test';

test('Create a admin', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
  await page.getByRole('option', { name: 'Admin' }).click();
  await page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();
  await page.getByRole('option', { name: 'Enabled' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('S');
  await page.getByRole('option', { name: 'Shaik data' }).click();
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill('super');
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('0000000a');
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill('0000000a');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('super');
  await page.getByRole('button', { name: 'Search' }).click();
  // await expect(page.getByText('(1) Record Found')).toBeVisible();
  await expect(page.getByRole('table')).toContainText('super');
});