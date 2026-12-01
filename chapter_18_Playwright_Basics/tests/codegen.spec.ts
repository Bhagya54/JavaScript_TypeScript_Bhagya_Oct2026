import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://bhagya554.github.io/QAKart/index.html');
  await page.getByTestId('username').click();
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').click();
  await page.getByTestId('password').fill('qa_secret');
  await expect(page.getByText('QAKart')).toBeVisible();
  await page.getByText('QAKart').click();
  await expect(page.locator('body')).toContainText('QA');
  await expect(page.getByTestId('login-button')).toMatchAriaSnapshot(`- button "Login"`);  
});