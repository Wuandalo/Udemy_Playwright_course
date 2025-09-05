import { expect } from '@playwright/test';

export async function loadHomePage(page) {
   await page.goto('https://www.example.com');
}

export async function assertTitle(page) {
   const element = page.getByText('shuaihdisuahdsaihaisu');
   expect(element).toBeVisible;
}
