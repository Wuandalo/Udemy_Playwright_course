import {expect, Locator, Page} from '@playwright/test'
import { AbstractPage } from './AbstractPage'

export class SearchResult extends AbstractPage{

    readonly resultSearch: Locator

    constructor(page: Page){
        super(page)
        this.resultSearch = page.locator("a[title='Test Cases']")

    }

    async expectResult(){
        await this.wait(300)
        await expect(this.resultSearch).toBeVisible()
    }

}