import {expect, Locator, Page} from '@playwright/test'
import {AbstractPage} from './AbstractPage'

export class FilterTransactions extends AbstractPage{

    readonly showTransactionsTable: Locator
    readonly accountSelectBox: Locator
    readonly noResults: Locator
    readonly findTransactionsTab: Locator
    readonly descriptionInput: Locator
    readonly findTransacitonButton: Locator
    readonly findTransactionTable: Locator

    constructor (page:Page){
        super(page)
        this.showTransactionsTable = page.locator('#all_transactions_for_account tbody tr')
        this.accountSelectBox = page.locator('#aa_accountId')
        this.noResults = page.locator('.well')
        this.findTransactionsTab = page.locator('text=Find Transactions')
        this.descriptionInput = page.locator('#aa_description')
        this.findTransacitonButton = page.locator('button[type=submit]')
        this.findTransactionTable = page.locator('#filtered_transactions_for_account tbody tr')
    }

    async showTransactions(){
        await this.accountSelectBox.selectOption('1')
        await expect(this.showTransactionsTable).toHaveCount(3)

        await this.accountSelectBox.selectOption('3')
        await expect(this.showTransactionsTable).toHaveCount(3)
        
        await this.accountSelectBox.selectOption('6')
        await expect(this.noResults).toBeVisible()
    }

    async findTransactions(){
        await this.findTransactionsTab.click()
        await this.descriptionInput.fill("ONLINE")
        await this.findTransacitonButton.click()
        await this.wait(300)
        await expect(this.findTransactionTable).toHaveCount(2)
    }

}