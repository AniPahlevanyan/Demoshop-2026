import {test, expect} from '@playwright/test';


const CATEGORY_URL = 'https://demowebshop.tricentis.com/books';
const BASE_URL = 'https://demowebshop.tricentis.com';


const SELECTORS = {};


test.describe('Positive Scenarios', ()=>{


    test.beforeEach(async({page})=>{
          await page.goto(BASE_URL);
    });

    test("", async({page})=>{
        const sliderWrapper = page.locator("#nivo-slider");
        const sliderWrapper = page.locator





    });
});