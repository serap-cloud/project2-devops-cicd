import { chromium } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

async function main(): Promise<void> {
  const email = process.env.BULUTISTAN_EMAIL ?? '';
  const password = process.env.BULUTISTAN_PASSWORD ?? '';

  if (!email || !password) {
    throw new Error('BULUTISTAN_EMAIL ve BULUTISTAN_PASSWORD ortam değişkenlerini tanımlayın.');
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto('https://portal.bulutistan.callie.center/auth/login', { waitUntil: 'domcontentloaded' });
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    try {
      await page.waitForURL((url) => !url.pathname.includes('/auth/login'), { timeout: 15_000 });
      console.log('Giriş işlemi tamamlandı.');
    } catch {
      console.log('Login butonu tıklandı; sayfa /auth/login içinde kalmaya devam etti. Kullanıcı adı/şifre kontrol ediniz.');
    }
  } finally {
    await browser.close();
  }
}

main().catch((error: Error) => {
  console.error('Otomasyon hatası:', error.message);
  process.exit(1);
});
