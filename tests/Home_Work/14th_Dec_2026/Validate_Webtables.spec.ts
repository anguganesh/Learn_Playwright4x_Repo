import test, { Locator } from "@playwright/test";


test("Validate WebTables", async({page}) => {
    let searchName = "kabir"

    await page.goto("https://app.thetestingacademy.com/playwright/webtable")
    let searchBox : Locator = page.getByRole('searchbox', { name: 'Search employee table' })
    let allTableRecords : Locator = page.locator("table tbody tr")

    page.waitForSelector("table tbody tr", {state : "attached"})
    searchBox.fill(searchName)
    await allTableRecords
                .filter({hasText : searchName})
                .locator("//td[1]/input")
                .check()
})