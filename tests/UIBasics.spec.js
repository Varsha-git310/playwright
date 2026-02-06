const { test, expect } = require("@playwright/test");
const { text } = require("stream/consumers");

test.only('Browser Playwright test', async ({ browser }) => {
    //chrome -plugins/ cookies
    const context = await browser.newContext();// it use for open fresh browser like incognitive
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    const username = page.locator('#username');
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");
    await username.fill("varsha");
    await page.locator("[type='password']").fill("learning");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
    //const listitemaa = await page.locator("//h4[@class='card-title']")[1]
    //console.log(listitemaa);
    await page.pause();
});

test('Page Playwright test', async ({ page }) => {
    //chrome -plugins/ cookies
    // const context = await brower.newcontext(); // it use for open fresh browser like incognitive
    //const page = await context.newPage();
    //Suppose we need default brower with new page then no need to write above 2 line code, 
    // just use another fixture 'page' and comment 2 lines) ,page fixture automatically open default brower with new page
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});

test('UI Control', async ({ page }) =>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("//select[@class='form-control']").selectOption('consult');
    await page.locator("//input[@value='user']").click();
    await page.locator("//button[@id='okayBtn']").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("//input[@id='terms']").check();
    await expect (page.locator("//input[@id='terms']")).toBeChecked();
    await page.locator("//input[@id='terms']").uncheck();
    expect ( await page.locator("//input[@id='terms']").isChecked()).toBeFalsy();//toBeFalsy just checking true or false
    const documentlink = page.locator("[href*='documents-request']");
    await expect(documentlink).toHaveAttribute('class', 'blinkingText');
    //await page.pause();
 });

 // await is require only when we perform the action-in line no 45 and 47 we performing the operation outside only so await is starting position
 //  but in line no 49 we performing the opration inside i.e ischecked so await is inside

 test('Child window handling', async ({browser})=>{

    const context = await browser.newContext();// it use for open fresh browser like incognitive
    const page = await context.newPage();
    const username = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentlink = page.locator("[href*='documents-request']");
   
    const [newPage] =await Promise.all(
        [
             context.waitForEvent('page'),// it waiting for new page open 
             documentlink.click(),

        ])
   const text = await newPage.locator("//p[@class='im-para red']").textContent();
   console.log(text);
   const arrytext =text.split("@");
   const Domain=arrytext[1].split(" ")[0]
   console.log(Domain);
 await page.locator("#username").fill(Domain);
 //await page.pause();

 });

