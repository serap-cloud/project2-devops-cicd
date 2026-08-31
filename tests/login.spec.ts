import { expect, test } from '@playwright/test';

test('login to Callie portal', async ({ page }) => {
  const email = process.env.BULUTISTAN_EMAIL ?? '';
  const password = process.env.BULUTISTAN_PASSWORD ?? '';

  if (!email || !password) {
    throw new Error('Set BULUTISTAN_EMAIL and BULUTISTAN_PASSWORD environment variables before running the test.');
  }

  await page.goto('https://portal.bulutistan.callie.center/auth/login');
  await expect(page).toHaveTitle(/Callie AI/i);

  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.waitForURL((url) => !url.pathname.includes('/auth/login'), { timeout: 30_000 });
});
