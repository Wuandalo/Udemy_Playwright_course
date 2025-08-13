import {Locator, Page} from '@playwright/test'

export class NavBar{
    
    readonly page: Page
    readonly accountActivity: Locator
    readonly transferFunds: Locator
    readonly payBills: Locator

    constructor(page: Page){
        this.page = page
        this.accountActivity = page.locator('#account_activity_tab')
        this.transferFunds = page.locator('#transfer_funds_tab')
        this.payBills = page.locator('#pay_bills_tab')
    }

    async clickTab(tabName: string){
        switch (tabName){
            case 'Account Activity':
                await this.accountActivity.click()
                break;
            case 'Transfer Funds':
                await this.transferFunds.click()
                break;
            case 'Pay Bills':
                await this.payBills.click()
                break;
            default:
                throw new Error(`Invalid option: ${tabName}`);
        }
        
    }

}