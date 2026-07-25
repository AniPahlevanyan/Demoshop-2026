import {test, expect} from '@playwright/test';


const BASE_URL = 'https://demowebshop.tricentis.com';


const SELECTORS = {
    nextButton: '.nivo-nextNav',
    activeDot: '.nivo-control.active',
    controlNav: '.nivo-controlNav',
    mainImage: '.nivo-main-image',
} as const;


test.describe('Positive Scenarios', ()=>{


    test.beforeEach(async({page})=>{
          await page.goto(BASE_URL);
          await page.waitForSelector(SELECTORS.controlNav);
    });


    test('Check after clicking next button image is changed', async({page})=>{
        await expect(page.locator(SELECTORS.activeDot)).toHaveAttribute('rel', '0');

        await page.locator(SELECTORS.nextButton).click();

        await expect(page.locator(SELECTORS.activeDot)).toHaveAttribute('rel', '1');
    });


    test('Check after clicking next button image src is changed', async({page})=>{
        const mainImage = page.locator(SELECTORS.mainImage);
        const srcBefore = await mainImage.getAttribute('src');

        await page.locator(SELECTORS.nextButton).click();

        // Nivo обновляет .nivo-main-image src после анимации (~1с),
        // поэтому нужна автоожидающая проверка, а не мгновенный getAttribute
        await expect(mainImage).not.toHaveAttribute('src', srcBefore!);
    });


});
