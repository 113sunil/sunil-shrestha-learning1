import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('link', { name: 'client brand banner' })).toBeVisible();
  await expect(page.locator('#app')).toContainText('Time at Work');
  await page.getByRole('link', { name: 'My Info' }).click();
  await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Fname2');
  // await expect(page.getByRole('textbox', { name: 'Middle Name' })).toHaveValue('Santos');
  // await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue('DelaCruz');
  await expect(page.getByRole('heading', { name: 'Juan DelaCruz' })).toBeVisible();
});