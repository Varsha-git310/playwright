const { test, expect } = require("@playwright/test");
const {customtest} = require("../utils/test-base");
//Json data convert to-> String to ->js object
const dataset= JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));

test('End to End web page testing', async ({page})=>{
    const products =page.locator(".card-body")
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill(dataset.username);
    await page.locator("#userPassword").fill(dataset.password);
    await page.locator("#login").click();
     await page.waitForLoadState('networkidle');
     await page.locator (".card-body b").first().waitFor();
    const productsText = page.locator(".card-body b");
     const allTitles = await productsText.allTextContents();
    console.log(allTitles);
    const count = await products.count();
    for (let i=0; i<count; ++i){

        if(await products.nth(i).locator("b").textContent()=== dataset.productName){

            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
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

    expect(page.locator(".user__name.mt-5  [type='text']").first()).toHaveText(dataset.username);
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

    //await page.pause();



});

customtest.only(`End to End web`, async ({page,testDataForOrder})=>{
    const products =page.locator(".card-body")
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill(testDataForOrder.username);
    await page.locator("#userPassword").fill(testDataForOrder.password);
    await page.locator("#login").click();
     await page.waitForLoadState('networkidle');
     await page.locator (".card-body b").first().waitFor();
    const productsText = page.locator(".card-body b");
     const allTitles = await productsText.allTextContents();
    console.log(allTitles);
    const count = await products.count();
    
    });