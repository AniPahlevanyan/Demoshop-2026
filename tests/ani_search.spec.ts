import { test, expect } from "@playwright/test";

const BASE_URL = "https://demowebshop.tricentis.com";

test.describe('Search positive scenario', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
    });


    test("P-01 | Test valid data search", async ({ page }) => {

        await test.step("Login with valid credentials", async () => {
            await page.getByRole('link', { name: 'Log in' }).click();
            await page.getByRole('textbox', { name: 'Email:' }).fill('anitestingss@gmail.com');
            await page.getByRole('textbox', { name: 'Password:' }).fill('Krasotka888#');
            await page.getByRole('button', { name: 'Log in' }).click();
        });

        await test.step("check search input area and search button are visible", async()=>{
            await expect(page.locator("#small-searchterms")).toBeVisible();
            await expect(page.locator(".button-1.search-box-button")).toBeVisible();
        });

        await test.step("Search with part of the product name", async()=>{
             
                await page.locator('#small-searchterms').click();
                await page.locator('#small-searchterms').fill('create');
                await page.locator('form').filter({ hasText: '1 result is available, use up' }).getByRole('button').click();
        });

        await test.step("Expect correct info is visible", async()=>{
                await expect(page.locator('.add-info > .buttons')).toBeVisible();
                await expect(page.locator(".product-item")).toContainText("Create Your Own Jewelry");

                await expect(page.locator('.rating > div')).toBeVisible();
                await expect(page.getByText('100.00')).toBeVisible();
                await expect(page.getByRole('link', { name: 'Create Your Own Jewelry', exact: true })).toBeVisible();
                await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();

        });


    });


    test("P-02 | Search with full product name", async({page})=>{

        await test.step("Search with 'create your own jewelry' ", async()=>{
                await page.locator('#small-searchterms').click();
                await page.locator('#small-searchterms').fill('create your own jewelry');
                await page.getByRole('button', { name: 'Search' }).click();

        });
      
        await test.step("Expect correct URL and text", async()=>{

            await expect(page).toHaveURL("https://demowebshop.tricentis.com/search?q=create+your+own+jewelry");
            await expect(page.locator(".product-title ")).toContainText("Create Your Own Jewelry");
            await expect(page.locator(".page-title h1")).toContainText("Search");

        });

    });
    test("P-03 | Search by clicking enter area without clicking on 'Search' button", async({page})=>{

        await test.step("Fill search area with valid product and click on it", async()=>{
            await page.locator('#small-searchterms').fill('comp');
            await page.getByText('Build your own cheap computer').click();
        });
            

        await test.step("Expect 'Build your own cheap computer' areas visibilities", async()=>{
            await expect(page).toHaveURL("https://demowebshop.tricentis.com/build-your-cheap-own-computer");

            await expect(page.locator('#main-product-img-72')).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Build your own cheap computer' })).toBeVisible();
            await expect(page.getByText('Processor')).toBeVisible();
            await expect(page.getByText('RAM')).toBeVisible();
            await expect(page.getByText('HDD')).toBeVisible();
            await expect(page.getByText('Software')).toBeVisible();
            await expect(page.getByText('800.00').first()).toBeVisible();
            await expect(page.locator('#add-to-cart-button-72')).toBeVisible();

        });

            
    });

    test("P-04| verify enter key", async({page})=>{
        await page.locator('#small-searchterms').fill('computer');
        await expect(page.getByText("Build your own cheap computer Build your own computer Simple computer")).toBeVisible();
        await expect(page.locator("#ui-id-3")).toBeVisible();
        await page.locator("#ui-id-3").hover();
        await page.locator('#small-searchterms').press("Enter")


    });
});


    test.describe('Search negative scenario', () => {
        test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
        });

        test("Search with empty data", async({page})=>{

            
                await page.locator('#small-searchterms').click();
                    page.once('dialog', dialog => {
                    console.log(`Dialog message: ${dialog.message()}`);
                     dialog.dismiss().catch(() => {});
                     });
                await page.getByRole('button', { name: 'Search' }).click();
            

        });


        test("", async({page})=>{
            await test.step("", async()=>{});
            await test.step("", async()=>{});
            await test.step("", async()=>{});

        });


    

    });