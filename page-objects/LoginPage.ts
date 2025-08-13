import {expect, Locator, Page} from '@playwright/test'

export class LoginPage{
    
    readonly page: Page
    readonly usernameInput: Locator
    readonly passwordInput: Locator
    readonly submitButton: Locator
    readonly errorMessage: Locator
    readonly loginForm: Locator
    
    constructor(page:Page){
        this.page= page
        this.usernameInput = page.locator('#user_login')
        this.passwordInput = page.locator('#user_password')
        this.submitButton = page.locator('text=Sign in')
        this.errorMessage = page.locator('.alert-error')
        this.loginForm = page.locator('#login_form')
    }

    async login(username: string, password: string){
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.submitButton.click()
    }

    async assertErrorMessage(){
        await expect(this.errorMessage).toContainText('Login and/or password are wrong.')
    }

    async assertSuccessfullMessage(){
        await this.page.waitForSelector('#account_summary_tab')
    }

    async snapshotLoginForm(){
        await expect(this.loginForm).toBeVisible()
        expect(await this.loginForm.screenshot()).toMatchSnapshot('login-form.png')
    }

    async snapshotErrorMessage(){
        await this.login('incorrect_username','incorrect_password')
        await expect(this.errorMessage).toBeVisible()
        expect(await this.errorMessage.screenshot()).toMatchSnapshot('error-message.png')
    }


}