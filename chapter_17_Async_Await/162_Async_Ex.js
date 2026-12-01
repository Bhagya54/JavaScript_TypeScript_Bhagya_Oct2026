function getResult() {
    return Promise.resolve("PASS")
}

async function run() {
    let result = await getResult();
    console.log(result)
}

run()

//--------Playwright Code-----------
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.goto('https://playwright.dev/');//returns Promise so need to use await

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Playwright/);
    page.locator("sdsdsadas")//returns Locator so don't need to use await
}); 