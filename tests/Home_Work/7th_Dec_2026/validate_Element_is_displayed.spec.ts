import test, { expect, Locator } from "@playwright/test";

test("Validate Login is Successful", async({page}) => {

    await page.goto("https://katalon-demo-cura.herokuapp.com/")
    
    let makeAppointmentElement : Locator = page.getByRole('link', { name: 'Make Appointment' })
    await makeAppointmentElement.click()

    // Read username and password from textbox
    let username : Locator = page.getByRole('textbox', { name: 'Username' }).first()
    let password : Locator = page.getByRole('textbox', { name: 'Password' }).first()
    let usernameText : string = String(await username.inputValue())    
    let passwordText : string = String(await password.inputValue())

    // Fill Username and Password and Click Login Button
    let inputUsernameTextbox : Locator = page.locator("#txt-username")
    let inputPasswordTextbox : Locator = page.getByLabel('Password')
    let login : Locator = page.getByRole('button', { name: 'Login' })

    page.waitForSelector("#txt-username")
    await inputUsernameTextbox.fill(usernameText)
    await inputPasswordTextbox.fill(passwordText)
    await login.click()

    // Validate Make Appointment Heading is Visible
    let makeAppointmentHeading : Locator = page.getByRole('heading', { name: 'Make Appointment' })
    expect(makeAppointmentHeading).toBeVisible({visible : true})
    


})