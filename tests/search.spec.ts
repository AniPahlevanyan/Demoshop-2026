import {test, expect} from '@playwright/test';

const BASE_URL = "https://demowebshop.tricentis.com";

test.describe('Search negative scenario' ,()=>{

    test.beforeEach(async({page})=>{
        await page.goto(BASE_URL)
    });

    test('N01| Verify alert when searching with empty input', async ({ page }) => {
  
        await page.getByRole('button', { name: 'Search' }).click();

        page.once('dialog', async (dialog) => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('Please enter some search keyword');
        await dialog.accept(); 
        });

    });


    test('N02| Verify search with less than minimum characters(3)', async({page})=>{

        await test.step('Enter less than minimum characters(3)', async()=>{
            await page.locator('#small-searchterms').fill('bo');
            await page.getByRole('button', { name: 'Search' }).click();
        });

        await test.step('Verify error message and advanced search option', async()=>{
            await expect(page.locator('.page-title h1')).toHaveText('Search');
            await expect(page.getByText('Search term minimum length is')).toBeVisible();
            await expect(page.getByText('Search keyword:')).toBeVisible();
            await expect(page.getByText('Advanced search')).toBeVisible();
        });

    });

    test('N03| Verify search with non-existing product', async({page})=>{

        await test.step('Enter product that does not exist', async()=>{
            await page.locator('#small-searchterms').fill('crop top');
            await page.getByRole('button', { name: 'Search' }).click();
        });

        await test.step('Verify error message and advanced search option', async()=>{
            await expect(page.getByRole('heading', { name: 'Search' })).toBeVisible();
            await expect(page.getByText('No products were found that')).toBeVisible();
            await expect(page.getByText('Advanced search')).toBeVisible();
            await expect(page.getByText('Search keyword:')).toBeVisible();
        });
    });

});


test.describe('Search positive scenarios', ()=>{
     test.beforeEach(async({page})=>{
        await page.goto(BASE_URL)
    });

    test('P01| Verify search with existing product', async({page}) => {

        await test.step('Enter product that does not exist', async()=>{
            await page.locator('#small-searchterms').fill('computer');
            await page.getByRole('button', { name: 'Search' }).click();
      });  
    
        await test.step('Verify search results are displayed', async()=>{
            await expect(page.getByText('Search keyword:')).toBeVisible();
            await expect(page.getByRole('link', { name: 'Build your own cheap computer', exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Build your own computer', exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Build your own expensive computer', exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Simple Computer', exact: true })).toBeVisible();
        });
    });

    test('P02| Verify search with exact product name', async({page}) => {

        await test.step('Enter exact product name', async()=>{
            await page.locator('#small-searchterms').fill('Build your own computer');
            await page.locator('#ui-id-2').click();
      });  
    
        await test.step('Verify search results are displayed', async()=>{
            await expect(page.getByRole('strong').filter({ hasText: 'Build your own computer' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Build your own computer' })).toBeVisible();
            await expect(page.getByText('Build it').first()).toBeVisible();
            await expect(page.getByText('Availability:')).toBeVisible();
            await expect(page.getByText('Free shipping')).toBeVisible();
            await expect(page.locator('.rating > div').first()).toBeVisible();
            await expect(page.getByRole('link', { name: 'review(s)' })).toBeVisible();
            await expect(page.getByText('Processor')).toBeVisible();
            await expect(page.getByText('RAM')).toBeVisible();
            await expect(page.getByText('HDD')).toBeVisible();
            await expect(page.getByText('OS', { exact: true })).toBeVisible();
            await expect(page.getByText('Software')).toBeVisible();
            await expect(page.getByText('1200.00')).toBeVisible();
            await expect(page.getByText('Qty:')).toBeVisible();
            await expect(page.locator('#add-to-cart-button-16')).toBeVisible();
            await expect(page.getByRole('button', { name: 'Email a friend' })).toBeVisible();
            await expect(page.getByRole('button', { name: 'Add to compare list' })).toBeVisible();
            await expect(page.locator('#main-product-img-16')).toBeVisible();
            await expect(page.getByRole('link', { name: 'Picture of Build your own' }).first()).toBeVisible();
            await expect(page.getByRole('link', { name: 'Picture of Build your own' }).nth(1)).toBeVisible();
            await expect(page.getByRole('link', { name: 'Picture of Build your own' }).nth(2)).toBeVisible();
        });
    });

    test('P03| Verify search with partial keyword', async({page}) => {

        await test.step('Enter partial keyword', async()=>{
            await page.locator('#small-searchterms').click();
            await page.locator('#small-searchterms').fill('comp')
            await expect(page.getByRole('link', { name: /computer/i }).first()).toBeVisible();
            await page.locator('#ui-id-3').click();
            await expect(page.getByRole('strong').filter({ hasText: 'Build your own computer' })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Build your own computer' })).toBeVisible();
        }); 
    });

    test('P04 | Verify search using Enter key', async({page})=>{
        await test.step('Enter keyword and press Enter key', async()=>{
            await page.locator('#small-searchterms').fill('computer');
            await page.locator('#small-searchterms').press('Enter');
        });

        await test.step('Verify search results after pressing Enter', async()=>{});
            page.getByRole('strong').filter({ hasText: 'Build your own cheap computer' })
            await expect(page.getByRole('heading', { name: 'Build your own cheap computer' })).toBeVisible();
    });
});