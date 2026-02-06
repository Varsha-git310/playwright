const{test,expect} =require("@playwright/test")

test("Calendar validation",async({page})=>{

    const monthNumber ="6";
    const date ="15";
    const year ="2027"
    const expectedList =[monthNumber,date,year];
    await page.goto("https://www.makemytrip.com/");
  await page.locator('.commonModal__close').click();
  await page.locator('.fsw').click();
  await page.getByRole('img', { name: 'minimize' }).click();
  await page.getByRole('link', { name: 'Flights', exact: true }).click();
  await page.getByRole('textbox', { name: 'From DEL, Delhi Airport India' }).click();
  await page.getByRole('textbox', { name: 'From', exact: true }).fill('pune');
  await page.getByText('Pune, India').click();
  await page.getByRole('textbox', { name: 'To BLR, Bengaluru' }).click();
  await page.getByRole('textbox', { name: 'To', exact: true }).fill('che');
  await page.getByText('Chennai, India').click();
  await page.getByLabel('Tue Feb 03').getByText('3').click();
  await page.getByText('1 Traveller').click();
  //await page.getByText('‎').first().click();
  await page.getByText('Business', { exact: true }).click();
  await page.getByRole('button', { name: 'APPLY' }).click();
  });