import {test, expect} from '@playwright/test';
test('Verify the title',async ({page})=>{
await page.goto("https://bhagya554.github.io/QAKart/index.html")
await expect(page).toHaveTitle("QAKart - Login")
})