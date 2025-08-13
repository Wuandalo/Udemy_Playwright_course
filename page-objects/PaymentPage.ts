import {expect, Locator, Page} from '@playwright/test'

export class PaymentPage{
    
    readonly page: Page
    readonly payeeSelectBox: Locator
    readonly payeeDetailsButton: Locator
    readonly payeDatils: Locator
    readonly accountSelectBox: Locator
    readonly accAmountInput: Locator
    readonly dateInput: Locator
    readonly descriptionInput: Locator
    readonly submitPaymentButton: Locator
    readonly successMessage: Locator
    readonly purchaseCurrencyButton: Locator
    readonly currencySelectBox: Locator
    readonly sellRateMessage: Locator
    readonly prcAmountInput: Locator
    readonly usDollarRadioButton: Locator
    readonly calculateCostsButton: Locator
    readonly conversationAmountMessage: Locator
    readonly purchaseCashButton: Locator

    constructor(page: Page){
        this.page = page
        this.payeeSelectBox = page.locator('#sp_payee')
        this.payeeDetailsButton = page.locator('#sp_get_payee_details')
        this.payeDatils = page.locator('#sp_payee_details')
        this.accountSelectBox = page.locator('#sp_account')
        this.accAmountInput = page.locator('#sp_amount')
        this.dateInput = page.locator('#sp_date')
        this.descriptionInput = page.locator('#sp_description')
        this.submitPaymentButton = page.locator('#pay_saved_payees')
        this.successMessage = page.locator('#alert_container')   
        this.purchaseCurrencyButton = page.locator('text=Purchase Foreign Currency')
        this.currencySelectBox = page.locator('#pc_currency')
        this.sellRateMessage = page.locator('#sp_sell_rate')
        this.prcAmountInput = page.locator('#pc_amount')
        this.usDollarRadioButton = page.locator('#pc_inDollars_true')
        this.calculateCostsButton = page.locator('#pc_calculate_costs')
        this.conversationAmountMessage = page.locator('#pc_conversion_amount')
        this.purchaseCashButton = page.locator('#purchase_cash')    
    }

    async createPayment(payee: string, accountOption: string, amount: string, date: string, description: string){
        await this.payeeSelectBox.selectOption(payee)
        await this.payeeDetailsButton.click()
        await expect(this.payeDatils).toBeVisible()
        
        await this.accountSelectBox.selectOption(accountOption)
        await this.accAmountInput.fill(amount)
        await this.dateInput.fill(date)
        await this.descriptionInput.fill(description)
        await this.submitPaymentButton.click()
    }

    async assertPayment(){
        await expect(this.successMessage).toBeVisible()
        await expect(this.successMessage).toContainText('The payment was successfully submitted.')
    }

    async purchaseForeignCash(currency: string, amount: string,  ){
        await this.purchaseCurrencyButton.click()
        await this.currencySelectBox.selectOption(currency)
        await expect(this.sellRateMessage).toContainText('1 yen (JPY) = 0.01244 U.S. dollar (USD)')
        
        await this.prcAmountInput.fill(amount)
        await this.usDollarRadioButton.check()
        await this.calculateCostsButton.click()
        await expect(this.conversationAmountMessage).toContainText('8038.59 yen (JPY) = 100.00 U.S. dollar (USD)')
        
        await this.purchaseCashButton.click()

    }

    async assertPurchase(){
        await expect(this.successMessage).toBeVisible()
        await expect(this.successMessage).toContainText('Foreign currency cash was successfully purchased.')
    }


}