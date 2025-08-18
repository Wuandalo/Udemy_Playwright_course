import { test, expect } from '@playwright/test'
import { assertTitle, loadHomePage } from '../utils/helpers'

test("Hello world test", async ({page}) =>{
    await page.goto("http://example.com")
    const pageTitle = await page.locator('h1')
    await expect(pageTitle).toContainText('Example Domain')
})

test("Clicking on Elements", async ({page}) =>{
    await page.goto("http://zero.webappsecurity.com")
    await page.click('#signin_button')
    await page.click('text=Sign in')
    const errorMessage = await page.locator('.alert-error')
    await expect(errorMessage).toContainText('Login and/or password are wrong.')
})

test.skip("Selectors Examples", async ({page}) =>{
    //text
    await page.click('text=example')

    //Css Selectors
    await page.click('button')
    await page.click('#id')
    await page.click('.class')

    //Only visible css selectors - Visible on the page
    await page.click('.submit-button:visible')

    //Combinators
    await page.click('#username .first')

    //Xpath
    await page.click("//button")
})

test("Working with Inputs", async ({page}) =>{
    await page.goto("http://zero.webappsecurity.com")
    await page.click('#signin_button')
    await page.fill('#user_login','Any Username')
    await page.fill('#user_password','Any Password')
    await page.click('text=Sign in')
    const errorMessage = await page.locator('.alert-error')
    await expect(errorMessage).toContainText('Login and/or password are wrongs.')
})

test("Assertions", async ({page}) => {
    
    //Browser Assertions
    const url = "http://example.com"
    await page.goto(url)
    await expect(page).toHaveURL(url)
    await expect(page).toHaveTitle('Example Domain')

    //Element Positive Assertions
    const element = await page.locator('h1')
    await expect(element).toBeVisible()
    await expect(element).toHaveText('Example Domain') //Texto exato
    await expect(element).toHaveCount(1)

    //Element Negative Assertions
    const nonElement = await page.locator('h5')
    await expect(nonElement).not.toBeVisible
    await expect(nonElement).not.toHaveCount(1)

})

//Agrupando testes
test.describe.parallel.only('Hooks', () =>{
    
    //Antes de cada teste
    test.beforeEach(async ({page}) =>{
        page.goto("https://example.com")
    })

    test("Screenshots", async ({page}) =>{
        //Screenshot da pagina inteira
        await page.screenshot({path: 'fullScreenshot.png', fullPage:true})
        
        //Screenshot de um unico elemento
        const element = await page.locator('h1')
        await element.screenshot({path: 'OnlyOne.png'})
    
    })

    test("Screenshots 1", async ({page}) =>{
        //Screenshot da pagina inteira
        await page.screenshot({path: 'fullScreenshot.png', fullPage:true})
        
        //Screenshot de um unico elemento
        const element = await page.locator('h1')
        await element.screenshot({path: 'OnlyOne.png'})
    
    })

    test("Screenshots 2", async ({page}) =>{
        //Screenshot da pagina inteira
        await page.screenshot({path: 'fullScreenshot.png', fullPage:true})
        
        //Screenshot de um unico elemento
        const element = await page.locator('h1')
        await element.screenshot({path: 'OnlyOne.png'})
    
    })



    //Depois de cada teste
    test.afterEach(async ({page}) =>{
        page.close()
    })

})

//Funções customizadas
test('Custom Functions', async ({page}) =>{
    await loadHomePage(page)
    await assertTitle(page)
    const element = page.getByText('shuaihdisuahdsaihaisu')
    expect(element).toBeVisible
})