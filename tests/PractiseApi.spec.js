// const { test, expect, request } = require("@playwright/test");
// const loginPayLoad = {userEmail:"aditireddy@gmail.com", userPassword: "Varsha@123"}
// const OrderPayLoad = {orders: [{country: "Cuba", productOrderedId: "68e76a1af669d6cb0a071abf"}]}
// let token;
// let orderId;
// test.beforeAll(async() =>
// {
//     //login API
//     const apiContext = await request.newContext();
   
//        //
       
// test.beforeEach(()=>{

// })
// //create an order
// test('Place the order', async ({page})=>{

//     const apiUtils =new apiUtils(apiContext);
//     const orderId = createOrder(OrderPayLoad);
//     await page.addInitScript(value =>{

//         window.localStorage.setItem('token',value);
//     }, token);

//     const email ="";
//     const productName= 'ADIDAS ORIGINAL';
//     await page.goto("https://rahulshettyacademy.com/client/");
//     const products =page.locator(".card-body");
//      await page.locator (".card-body b").first().waitFor();
//     const Cardbody = page.locator(".card-body b");
//      const allTitles = await Cardbody.allTextContents();
//     console.log(allTitles);
//     const count = await products.count();
//     for (let i=0; i<count; ++i){

//         if(await products.nth(i).locator("b").textContent()=== productName){

//             //add to cart
//             await products.nth(i).locator("text= Add To Cart").click();
//             break;
//         }
//     }
//     await page.locator("[routerlink*='cart']").click();
//     await page.getByText("Orders History Page").click();
//     //await page.locator("[routerlink*='/dashboard/myorders']").click();
//     const ordercount = await dropdown.locator("button").count();
//     for(let i=0; i<orderId; ++i){

//         const text = await dropdown.locator("button").nth(i).textContent();
//         if(text ===orderId){

//             await dropdown.locator("button").nth(i).click();
//             break;
//         }
//     }

//     const orderDetails=await page.locator(".col-text").textContent();
//     await page.pause();
//     expect(orderId.includes(orderDetails)).toBeTruthy();
 
// });