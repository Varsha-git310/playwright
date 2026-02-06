const{test,expect,request} =require('@playwright/test');
const loginPayoad = {userEmail: "aditireddy@gmail.com", userPassword: "Varsha@123"};
let token;

test.beforeAll(async()=>{

 const apiContext = await request.newContext();

})