import { test } from '@playwright/test';
import { HomePage } from '../../page-objects/HomePage';
import { LoginPage } from '../../page-objects/LoginPage';

test.describe('Visual test for Login Page', () => {
   let homepage: HomePage;
   let loginPage: LoginPage;

   test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page);
      homepage = new HomePage(page);
      await homepage.visit('http://zero.webappsecurity.com/index.html');
      await homepage.clickSignIn();
   });

   test('Login Form', async ({ page }) => {
      await loginPage.snapshotLoginForm();
   });

   test('Login Error Message', async ({ page }) => {
      await loginPage.snapshotErrorMessage();
   });
});
