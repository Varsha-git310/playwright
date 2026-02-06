const{test,expect} =require("@playwright/test")

test("Calendar validation",async({page})=>{

    const monthNumber ="6";
    const date ="15";
    const year ="2027"
    const expectedList =[monthNumber,date,year];
    await page.goto("https://www.makemytrip.com/");
    //await page.waitForLoadState('networkidle');
    //await page.locator (".headerIconWrapper a").first().waitFor();
    await page.locator('.commonModal__close').click();
   // const closePopup = page.locator('button:has-text("Close")');

//if (await closePopup.isVisible({ timeout: 3000 })) {
 // await closePopup.click();
//}
    await page.getByRole('link', { name: 'Flights' }).click();
    await page.click('#fromCity');
    await page.getByText('Pune').click();
   // await page.getByText('Mumbai').click();
    const fromcity=await page.selectOption('#fromCity', {hasText:'Pune'});
    await fromcity.click();

    await page.selectOption('#toCity', {hasText:'Chennai'}).click();
    await page.locator('#travellers').click();
    await page.getByText('Business').click();
    await page.getByRole('button', { name: 'APPLY' }).click();

    
});