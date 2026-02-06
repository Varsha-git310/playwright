const { test, expect } = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
const { CartPage } = require('../pageobjects/CartPage');


test('End to End web page testing', async ({page})=>{
    
    const poManager =new POManager(page);
    const username ="aditireddy@gmail.com";
    const password ="Varsha@123";
    let productName='ADIDAS ORIGINAL';
    const products =page.locator(".card-body")
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username,password);
    const dashboardpage =poManager.getDashboardPage();
    await dashboardpage.searchProductAddCart(productName);
    await dashboardpage.NavigatetoCart();
    const cartpage =poManager.getCartPage();
    await cartpage.verifyProductIsDisplayed(productName);
    await cartpage.Checkout();
    //await page.locator("[routerlink*='cart']").click();
    //await page.locator("div li").first().waitFor();
    //const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    //expect(bool).toBeTruthy();
    //await page.locator("text=Checkout").click();
    
    await page.locator("[placeholder*='Country']").pressSequentially("Ind",{delay:100});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionscount = await dropdown.locator("button").count();
    for (let i=0; i<optionscount; ++i){

        const text = await dropdown.locator("button").nth(i).textContent();
        if(text ===" India"){

            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    expect(page.locator(".user__name.mt-5  [type='text']").first()).toHaveText(username);
    await page.locator("//a[@class='btnn action__submit ng-star-inserted']").click();
    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    await page.getByText("Orders History Page").click();
    //await page.locator("[routerlink*='/dashboard/myorders']").click();
    const ordercount = await dropdown.locator("button").count();
    for(let i=0; i<orderId; ++i){

        const text = await dropdown.locator("button").nth(i).textContent();
        if(text ===orderId){

            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    await page.pause();



});