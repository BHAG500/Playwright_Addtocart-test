//import{test, expect}from ('@playwright/test');
import { test, expect } from '@playwright/test';
test('LoginTest', async({page})=>{
await page.goto('https://demoblaze.com/index.html');
await page.click('#login2');
await page.fill('#loginusername', 'pavanol');
await page.fill('#loginpassword', 'test@123');
await page.click('//*[@id="logInModal"]/div/div/div[3]/button[2]');
await waitForTimeout(3000);
const nameOfUser = await page.locator('#nameofuser');

await expect(nameOfUser).containsText('Welcome pavanol');



})
