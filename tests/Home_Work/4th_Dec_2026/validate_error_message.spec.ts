import test, { expect, Locator } from "@playwright/test";

test("Validate Login Error Message", async({page}) => {

    await page.goto("https://wingify.com/free-trial/")
    let emailElement : Locator = page.getByRole('textbox', { name: 'Business Email*' })
    let receiveCheckBoxElement : Locator = page.getByRole('checkbox', { name: 'Yes, I agree to receive', exact : false })
    let privacyCheckbox : Locator = page.getByRole('checkbox', { name: 'I agree to Wingify\'s Privacy' })
    let accountButton : Locator = page.getByRole('button', { name: 'Create a Free Trial Account' })
    let errorMessage : Locator = page.locator("form[id='free-trial-step1'] div[class*='invalid-reason']")

    await emailElement.fill("aganesh@gmail.com")
    await receiveCheckBoxElement.click()
    await privacyCheckbox.click()
    await accountButton.click()

    let actualMessage = await errorMessage.textContent()
    expect(actualMessage).toEqual("gmail.com doesn't look like a business domain. Please use your business email.")
   // await page.pause()

})