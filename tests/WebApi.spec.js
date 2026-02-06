
const{test,expect,request} =require('@playwright/test');
const loginPayoad = {userEmail: "aditireddy@gmail.com", userPassword: "Varsha@123"};
let token;

test.beforeAll(  async()=>{

    const apiContext = await request.newContext();
    const loginResponse = apiContext.post("https://rahulshettyacademy.com/client/#/auth/login",
        {
            data:loginPayoad
        
})

    //expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token= loginResponseJson.token;
    console.log(token);
});

test.beforeEach(()=>{


});

test.only('login Playwright test', async ({ page }) => {

    await page.addInitScript(value => {

        window.localStorage.setItem('token',value);
    }, token);
    const Email="";
    const productName='ADIDAS ORIGINAL';
   await page.goto("https://rahulshettyacademy.com/client/")
    //await page.locator(".card-body b").first().waitFor();//if for all the time networkidle method not work then we can use this line for wait 
    const Cardbody = page.locator(".card-body b");
    //console.log(await Cardbody.first().textContent());
     const allTitles = await Cardbody.allTextContents();
    console.log(allTitles);
    const count=await Cardbody.count();
    //await page.pause();
});

