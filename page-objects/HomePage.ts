import {expect, Locator, Page} from '@playwright/test'

export class HomePage{

    readonly page: Page
    readonly signInButton: Locator
    readonly doNotConsentButton : Locator
    readonly searchInput: Locator

    constructor(page:Page){
        this.page= page
        this.signInButton = page.locator('#signin_button')
        this.doNotConsentButton = page.locator("text='Do not consent'")
        this.searchInput = page.locator('input[title=Search]')

    }

    async visit(url: string){
        await this.page.goto(url)
    }

    async clickSignIn(){
        await this.signInButton.click()
    }

    async clickDoNotConsent(){
        await this.doNotConsentButton.click()
    }

    async searchTerm(searchWord: string){
        await this.searchInput.fill(searchWord)
        await this.page.keyboard.press('Enter')
    }

}