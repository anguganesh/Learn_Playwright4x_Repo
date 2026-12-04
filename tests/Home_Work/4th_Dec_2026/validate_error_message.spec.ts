import test, { expect, Locator } from "@playwright/test";

test("Validate Login Error Message", async({page}) => {

    await page.goto("https://wingify.com/free-trial/")
    let emailElement : Locator = page.getByRole('textbox', { name: 'Business Email*' })
    let receiveCheckBoxElement : Locator = page.getByRole('checkbox', { name: 'Yes, I agree to receive', exact : false })
    let privacyCheckbox : Locator = page.getByRole('checkbox', { name: 'I agree to Wingify\'s Privacy' })
    let accountButton : Locator = page.getByRole('button', { name: 'Create a Free Trial Account' })
    let errorMessage : Locator = page.locator("form[id='free-trial-step1'] div[class*='invalid-reason']")

    let inputEmail : string = "test@gmail.com"
    let inputArray : Array<string> = inputEmail.split("@")
    let domain : string = inputArray[inputArray.length - 1]
    await emailElement.fill(inputEmail)
    await receiveCheckBoxElement.check()
    await privacyCheckbox.check()
    await accountButton.click()

    let actualMessage = await errorMessage.textContent()
    expect(actualMessage).toEqual(`${domain} doesn't look like a business domain. Please use your business email.`)

})