import test, { expect, Locator } from "@playwright/test";


test("Validate Element is Displayed in Dashboard Page", async ({page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/")
    let username : Locator = page.getByPlaceholder("Username", {exact : true})
    let pasword : Locator = page.getByPlaceholder("Password", {exact : true})
    let login : Locator = page.getByText("Login")
    let ttaCartTextElement : Locator = page.locator("header[data-test='primary-header'] span")

    await username.fill("standard_user")
    await pasword.fill("tta_secret")
    await login.click()

    expect(ttaCartTextElement).toBeVisible({visible : true})
    expect(page).toHaveURL(/ttacart/)

})