import{test, expect} from '@playwright/test';
test('Add to cart', async({page})=>{
await page.goto('https://practicesoftwaretesting.com/');
await page.waitForTimeout(2000);
await page.click("//h5[normalize-space()='Combination Pliers']");
await page.click('#btn-add-to-cart');
await page.waitForTimeout(5000);
await page.click("a[aria-label='cart'] fa-icon[class='ng-fa-icon px-1'] svg");
await page.waitForTimeout(3000);
const cartItem = await page.locator("//span[@class='product-title']");
await expect(cartItem).toContainText("Combination Pliers");






} )