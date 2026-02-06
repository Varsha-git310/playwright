const { test, expect } = require("@playwright/test");

test.only('login Playwright test', async ({ browser }) => {
    const context = await browser.newContext();// it use for open fresh browser like incognitive
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    const register = page.locator("a.btn1");
    await register.click();
    await page.locator("#firstName").fill("Aditi");
    await page.locator("#lastName").fill("Reddy");
    await page.locator("#userEmail").fill("aditireddy@gmail.com");
    await page.locator("#userMobile").fill("9876567898");
    await page.locator('select[formcontrolname="occupation"]').selectOption('3: Engineer');
    await page.locator("//input[@value='Female']").click();
    await page.locator('//input[@id="userPassword"]').fill("Varsha@123");
    await page.locator('//input[@id="confirmPassword"]').fill("Varsha@123");
    await page.locator("//input[@type='checkbox']").check();
    console.log(await page.locator("//div[contains(text(),'I am 18 year or Older')]").textContent());
    await page.locator("//input[@id='login']").click();
    const toastmessage = page.locator("//div[@id='toast-container']");
    // const toastmessage = page.locator('.toast-message');
    await expect(toastmessage).toBeVisible();
    await expect(toastmessage).toHaveText("User already exisits with this Email Id!")
    await page.locator('a.text-reset').click();
    await page.locator("#userEmail").fill("aditireddy@gmail.com");
    await page.locator("#userPassword").fill("Varsha@123");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    //await page.locator(".card-body b").first().waitFor();//if for all the time networkidle method not work then we can use this line for wait 
    const Cardbody = page.locator(".card-body b");
    //console.log(await Cardbody.first().textContent());
     const allTitles = await Cardbody.allTextContents();
    console.log(allTitles);
    //await page.pause();
});

