import { test } from 'playwright/test';
import { LoginPage } from '../../page-objects/LoginPage';
import { HomePage } from '../../page-objects/HomePage';
import { SearchResult } from '../../page-objects/SearchResult';
import { FeedbackForm } from '../../page-objects/FeedbackForm';
import { NavBar } from '../../page-objects/components/NavBar';
import { TransferFunds } from '../../page-objects/TransferFunds';
import { PaymentPage } from '../../page-objects/PaymentPage';
import { FilterTransactions } from '../../page-objects/FilterTransactions';

let homePage: HomePage;
let loginPage: LoginPage;
let searchResult: SearchResult;
let feedbackForm: FeedbackForm;
let navBar: NavBar;
let transferFunds: TransferFunds;
let paymentPage: PaymentPage;
let filterTransactions: FilterTransactions;

test.describe.parallel('Login / Logout flow', () => {
   test.beforeEach(async ({ page }) => {
      homePage = new HomePage(page);
      loginPage = new LoginPage(page);
      await homePage.visit('http://zero.webappsecurity.com/index.html');
      await homePage.clickSignIn();
   });

   test('Negative scenario for login', async ({}) => {
      await loginPage.login('incorrect_username', 'incorrect_password');
      await loginPage.assertErrorMessage();
   });

   test('Positive scenario for login + logout', async ({}) => {
      await loginPage.login('username', 'password');
      await loginPage.assertSuccessfullMessage();
   });
});

test.describe.parallel('Search result', () => {
   test('Search for results', async ({ page }) => {
      homePage = new HomePage(page);
      searchResult = new SearchResult(page);
      await homePage.visit('https://practice.automationtesting.in/');
      await homePage.clickDoNotConsent();
      await homePage.searchTerm('test');
      await searchResult.expectResult();
   });
});

test.describe.parallel('Feedback form', () => {
   test('Reset Form', async ({ page }) => {
      homePage = new HomePage(page);
      feedbackForm = new FeedbackForm(page);
      await homePage.visit('https:demo.automationtesting.in/Register.html');
      await homePage.clickDoNotConsent();
      await feedbackForm.fillForm(
         'First name',
         'Last name',
         'A new address',
         'email@email.com',
         '987654321',
         'HTML',
         'India',
         '1995',
         'March',
         '14',
         '123',
      );
      await feedbackForm.resetForm();
      await feedbackForm.checkReset();
   });
});

test.describe.parallel('Transfer Funds and Make Payments', () => {
   test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page);
      homePage = new HomePage(page);
      navBar = new NavBar(page);
      transferFunds = new TransferFunds(page);
      await homePage.visit('http://zero.webappsecurity.com/index.html');
      await homePage.clickSignIn();
      await loginPage.login('username', 'password');
      await navBar.clickTab('Transfer Funds');
   });

   test('Transfer Founds', async ({}) => {
      await transferFunds.fillTransfer('3', '4', '200', 'Test Subscription');
      await transferFunds.submitTransfer();
   });
});

test.describe.parallel('Payment function', () => {
   test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page);
      homePage = new HomePage(page);
      navBar = new NavBar(page);
      transferFunds = new TransferFunds(page);
      paymentPage = new PaymentPage(page);
      await homePage.visit('http://zero.webappsecurity.com/index.html');
      await homePage.clickSignIn();
      await loginPage.login('username', 'password');
      await navBar.clickTab('Pay Bills');
   });

   test('Pay Bill', async ({}) => {
      await paymentPage.createPayment('apple', '4', '500', '2024-12-17', 'Test Description');
      await paymentPage.assertPayment();
   });

   test('Purchase Foreign currency cash', async ({}) => {
      await paymentPage.purchaseForeignCash('JPY', '100');
      await paymentPage.assertPurchase();
   });
});

test.describe.parallel('Filter Transactions', () => {
   test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page);
      homePage = new HomePage(page);
      navBar = new NavBar(page);
      filterTransactions = new FilterTransactions(page);
      await homePage.visit('http://zero.webappsecurity.com/index.html');
      await homePage.clickSignIn();
      await loginPage.login('username', 'password');
      await navBar.clickTab('Account Activity');
   });

   test('Show transactions', async ({}) => {
      await filterTransactions.showTransactions();
   });

   test('Find Transaction', async ({}) => {
      await filterTransactions.findTransactions();
   });
});
