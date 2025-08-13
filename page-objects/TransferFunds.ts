import {expect, Locator, Page} from '@playwright/test'

export class TransferFunds{
    
    readonly page:Page
    readonly fromAccountList: Locator
    readonly toAccountList: Locator
    readonly amountInput: Locator
    readonly descriptionInput: Locator
    readonly submitButton: Locator
    readonly verifyMessageLabel: Locator
    readonly submittedMessageLabel: Locator

    constructor(page: Page){
        this.page = page
        this.fromAccountList = page.locator('#tf_fromAccountId')
        this.toAccountList = page.locator('#tf_toAccountId')
        this.amountInput = page.locator('#tf_amount')
        this.descriptionInput = page.locator('#tf_description')
        this.submitButton = page.locator('#btn_submit')
        this.verifyMessageLabel = page.locator('.board-header')
        this.submittedMessageLabel = page.locator('text=You successfully submitted your transaction.')

    }

    async fillTransfer(
        fromAccountOption: string,
        toAccountOption: string,
        amount: string,
        description: string){
        await this.fromAccountList.selectOption(fromAccountOption)
        await this.toAccountList.selectOption(toAccountOption)
        await this.amountInput.fill(amount)
        await this.descriptionInput.fill(description)
    }

    async submitTransfer(){
        await this.submitButton.click()
        await expect(this.verifyMessageLabel).toContainText('Verify')
        await expect(this.fromAccountList).toBeDisabled
        await expect(this.toAccountList).toBeDisabled
        await expect(this.amountInput).toBeDisabled
        await expect(this.descriptionInput).toBeDisabled
        await this.submitButton.click()
        await expect(this.submittedMessageLabel).toBeVisible
    }


        
}