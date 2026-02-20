 //const{test,expect}=require('@playwright/test')

import { test, expect } from '@playwright/test';



 test('First Playwright Test', async ({browser})=>
{

    const context=await browser.newContext();
   const Page=await context.newPage();
    await Page.goto('https://Google.com');
     console.log(await Page.title());
    await expect(Page).toHaveTitle('Google');
}
 );


test('Page Playwright Test', async ({page})=>
{
    await page.goto('https://Gmail.com');
    console.log(await page.title());
    await expect(page).toHaveTitle('Gmail');
}
);

test('Login Case Login Page', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("standard_user");
    await page.locator("[name='password']").fill("secret_sauce");
    await page.locator("#signInBtn").click();
    console.log(await page.locator('[style="display: block;"]').textContent());
await expect(page.locator('[style="display: block;"]')).toContainText("Incorrect");
}
);

test('Login Case Login Page  Positive', async ({page})=>
{
    const userName= page.locator("#username");
const password= page.locator("[name='password']");
const signInBtn= page.locator("#signInBtn");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    //await signInBtn.click();
//    console.log(await page.locator(".card-body a").first().textContent());
//    console.log(await page.locator(".card-body a").nth(1).textContent());
    
// 1st Way to print all the text
   // await page.waitForLoadState('networkidle');
// 2nd Way to print all the text
   await Promise.all([
   // page.waitForNavigation(),
    page.waitForURL('https://rahulshettyacademy.com/angularpractice/shop'),
    signInBtn.click()
   ]);

    console.log(await page.locator(".card-body a").allTextContents());

}
);

test('Ui Controls', async ({page})=>
{
const userName= page.locator("#username");
const password= page.locator("[name='password']");
const signInBtn= page.locator("#signInBtn");
const selectuser= page.locator("select.form-control");
const radiobtn= page.locator("[value='user']");
const okaybtn= page.locator("#okayBtn");
const termscheck= page.locator("#terms");
const blinkingtext=page.locator('[href*="documents-request"]');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await userName.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");
await selectuser.selectOption("consult");
await radiobtn.click();
await okaybtn.click();
console.log("Radio button check status -->",await radiobtn.isChecked());
await expect(radiobtn).toBeChecked();
await termscheck.click();
expect(await termscheck.isChecked()).toBeTruthy();
console.log("checkbox status -->",await termscheck.isChecked());
await expect(termscheck).toBeChecked();
await termscheck.uncheck();
await expect(termscheck).not.toBeChecked();
console.log("checkbox status -->",await termscheck.isChecked());
 expect(await termscheck.isChecked()).toBeFalsy();
 await expect(blinkingtext).toHaveAttribute("class","blinkingText");

// await page.pause();

//await signInBtn.click();


}
);
    test('focusing on new page', async ({browser})=>
    {
        
        const context=await browser.newContext();
       const Page=await context.newPage();
       const blinkingtext=Page.locator('[href*="documents-request"]');
        await Page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        const userName= Page.locator("#username");
         const [newPage]=await Promise.all([
            context.waitForEvent('page'),
            blinkingtext.click()
         ]);
         const textlocator=  newPage.locator("p.red");
const text=  await textlocator.textContent();
const emailtext = text.split("at")[1] .trim().split(" ")[0];
console.log(emailtext);
            console.log(text);

await userName.fill(emailtext);
await Page.pause();
    }
    );

   

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('div').filter({ hasText: 'Swag Labs' }).nth(5).click();
});



test('test123', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Free Access to InterviewQues/' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'Courses' }).click();
  await page1.goto('https://courses.rahulshettyacademy.com/l/products?sortKey=recommended&sortDirection=asc&page=1');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).fill('murali');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('fdfdfdf');
  await page.getByRole('combobox').selectOption('teach');
  await page.locator('span').nth(5).click();
  await page.getByRole('button', { name: 'Sign In' }).click();
});