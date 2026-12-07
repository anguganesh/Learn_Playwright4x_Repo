import test, { Locator } from "@playwright/test";


test("Enter Login Credentials", async({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter")

       /* let username : Locator = page.getByRole('textbox', { name: 'Email Address' })
    let password : Locator = page.getByRole('textbox', { name: 'Password' })
    let login : Locator = page.getByTestId('login-button') */
    
    let username : Locator = page.locator("#email")
    let password : Locator = page.locator("#password")
    let login : Locator = page.locator("button[class='login-btn']")

    await username.fill("test@gmail.com")
    await password.fill("test123")
    await login.click()

})