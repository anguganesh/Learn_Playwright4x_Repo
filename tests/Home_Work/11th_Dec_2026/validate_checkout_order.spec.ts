import {expect, Locator, test } from "@playwright/test"


test("Validate Checkout", async ({page}) => {

    await page.goto("https://bstackdemo.com/")
    await page.waitForLoadState("domcontentloaded")

    let signIn : Locator = page.getByRole('link', { name: 'Sign In' })
    let login : Locator = page.getByRole('button', { name: 'Log In' })
    let username : Locator = page.locator("#username")
    let usernameInput : Locator = page.getByText('image_not_loading_user')
    let password : Locator = page.locator("#password")
    let passwordInput : Locator = page.getByText('testingisfun99', { exact: true })
    let closeIcon : Locator =  page.getByText('X', { exact: true })  
    let checkout : Locator =   page.getByText('Checkout')
    let quantityIcon : Locator = page.locator("div[class='float-cart'] > span > span[class='bag__quantity']")
    let firstname : Locator = page.getByRole('textbox', { name: 'First Name' })
    let lastname : Locator = page.getByRole('textbox', { name: 'Last Name' })
    let address : Locator = page.getByRole('textbox', { name: 'Address' })
    let state : Locator = page.getByRole('textbox', { name: 'State/Province' })
    let postalCode : Locator = page.getByRole('textbox', { name: 'Postal Code' })
    let submit : Locator = page.getByRole("button", {name : "Submit"})
    let actualTotal : Locator = page.locator("span[class='cart-priceItem-value']")

    let expectedPhoneNamesList : Array<string> = ["iPhone 12","Galaxy S20"]
    


    await signIn.click()

    await username.click()
    await usernameInput.click();
    await password.click()
    await passwordInput.click();
    await login.click()

    await page.waitForTimeout(5000)
    await page.waitForSelector("div[class='shelf-item']")

    let pricesList : Array<string> = new Array<string>()
    for(let eachPhoneName of expectedPhoneNamesList) {
        let eachItemPrice  = await page.locator("div[class='shelf-item']")
                                    .filter({has : page.locator(`//p[text()='${eachPhoneName}']`)})
                                    .first()
                                    .locator("div[class='shelf-item__price'] div[class='val']")
                                    .textContent()
        pricesList.push(String(eachItemPrice))
    }

   
    console.log(pricesList)
   
    for(let eachPhone of expectedPhoneNamesList) {
        let addToCart : Locator =   page.locator("div[class='shelf-item']")
                                    .filter({has : page.locator(`//p[text()='${eachPhone}']`)})
                                    .first()
                                    .locator("div[class='shelf-item__buy-btn']")
        await addToCart.click()

        if(await closeIcon.isVisible()) {
            await closeIcon.click()
        }
    }
    
                                     
    await quantityIcon.click()                                           
    await checkout.click()
    
    // Fill checkout form
    await firstname.fill("First Name")
    await lastname.fill("Last Name")
    await address.fill("Bangalore")
    await state.fill("Karnataka")
    await postalCode.fill("567676")
    await submit.click()

    await page.waitForTimeout(3000)
    let actualPhoneNames : string[] = await page.locator("li[class*='productList-item']")
                                                .filter({has : page.locator("//*[contains(@class, 'product-title')]")})
                                                .locator("//*[contains(@class, 'product-title')]")
                                                .allTextContents()

    console.log(actualPhoneNames)
    expect(actualPhoneNames).toEqual(expectedPhoneNamesList)
    let expectedSum : number = pricesList.map(eachPrice => eachPrice.replaceAll("$", ""))
                                .map(eachValue => Number(eachValue))
                                .reduce((a, b) => a + b , 0)

    
    let actualSum : string | null = await actualTotal.textContent()
    let actualSumValue : number  = Number(actualSum?.replaceAll("$", ""))
    expect(expectedSum).toEqual(actualSumValue)

})

