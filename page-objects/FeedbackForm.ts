import {expect, Locator, Page} from '@playwright/test'

export class FeedbackForm{
    
    readonly page: Page
    readonly inputFirstName: Locator
    readonly inputLastName: Locator
    readonly inputAddress: Locator
    readonly inputEmail: Locator
    readonly inputTelephone: Locator
    readonly radioButtonMaleSex: Locator
    readonly selectorSkills: Locator
    readonly selectorCountry: Locator
    readonly selectorYear: Locator
    readonly selectorMonth: Locator
    readonly selectorDay: Locator
    readonly inputFirstPassword: Locator
    readonly inputSecondPassword: Locator
    readonly buttonResetForm: Locator

    constructor(page:Page){
        this.page= page
        this.inputFirstName = page.locator("input[placeholder='First Name']")
        this.inputLastName = page.locator("input[placeholder='Last Name']")
        this.inputAddress = page.locator("textarea[ng-model='Adress']")
        this.inputEmail = page.locator("input[type='email']")
        this.inputTelephone = page.locator("input[type='tel']")
        this.radioButtonMaleSex = page.locator("input[value='Male']")
        this.selectorSkills = page.locator("#Skills")
        this.selectorCountry = page.locator("#country")
        this.selectorYear = page.locator("#yearbox")
        this.selectorMonth = page.locator("select[placeholder='Month']")
        this.selectorDay = page.locator("#daybox")
        this.inputFirstPassword = page.locator("#firstpassword")
        this.inputSecondPassword = page.locator("#secondpassword")
        this.buttonResetForm = page.locator("#Button1")
    }

    async fillForm(
        firstName: string,
        lastname: string,
        addres: string,
        email: string,
        tel: string,
        skills: string,
        country: string,
        year: string,
        month: string,
        day: string,
        password: string){
            await this.inputFirstName.fill(firstName)
            await this.inputLastName.fill(lastname)
            await this.inputAddress.fill(addres)
            await this.inputEmail.fill(email)
            await this.inputTelephone.fill(tel)
            await this.radioButtonMaleSex.check()
            await this.selectorSkills.selectOption(skills)
            await this.selectorCountry.selectOption(country)
            await this.selectorYear.selectOption(year)
            await this.selectorMonth.selectOption(month)
            await this.selectorDay.selectOption(day)
            await this.inputFirstPassword.fill(password)
            await this.inputSecondPassword.fill(password)
    }

    async resetForm(){
        await this.buttonResetForm.click()
    }

    async checkReset(){
        await expect(this.inputFirstName).toBeEmpty() 
        await expect(this.inputSecondPassword).toBeEmpty()
    }

}