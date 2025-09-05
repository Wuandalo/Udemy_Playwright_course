import { test } from '@playwright/test';

test.describe('Tips & Tricks Section', () => {
   //Pass all the details about the test, test project and test configuration
   test('TestInfo Object', async ({ page }, testInfo) => {
      await page.goto('https://www.example.com');
      console.log(testInfo);
   });

   test('Test Skip Browser', async ({ page, browserName }) => {
      test.skip(browserName === 'firefox', 'Feature is not implemented yet on Firefox');
      await page.goto('https://www.example.com');
   });

   test('Test Fixme', async ({ page, browserName }) => {
      test.fixme(browserName === 'firefox', 'Its not working for the moment');
      await page.goto('https://www.example.com');
   });

   //Parametrized test (multiple scenarios)
   const people = ['Gustavo', 'Marku', 'Guigui', 'Marcella', 'Laura'];
   for (const name of people) {
      test(`Running tests for ${name}`, async ({ page }) => {
         await page.goto('http://zero.webappsecurity.com/index.html');
         await page.fill('#searchTerm', name);
      });
   }

   test('Mouse moviment Simulation', async ({ page }) => {
      await page.goto('https://en.wikipedia.org/wiki/Main_Page');
      await page.mouse.down();
      await page.mouse.up();
   });

   test('Multiple Browser Tabs inside 1 browser', async ({ browser }) => {
      const context = await browser.newContext();
      const page1 = await context.newPage();
      await page1.goto('http://zero.webappsecurity.com/index.html');

      const page2 = await context.newPage();
      await page2.goto('https://example.com');
   });
});
