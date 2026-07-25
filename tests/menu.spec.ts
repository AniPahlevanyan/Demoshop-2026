import {test, expect} from '@playwright/test';
const Base_URL = "https://demowebshop.tricentis.com";
const SELECTORS = {
    topMenu: '.header-menu > .top-menu',
    subMenu:'.header-menu > .top-menu .sublist.firstLevel',
    menuLinks:'.header-menu > .top-menu >li >a'
};

test.describe('Menu Positive Scenarios', ()=>{

    test.beforeEach( async({page})=>{
        await page.goto(Base_URL);
        });

    test('P-01 | Menu Visible', async({page})=>{
        await expect(  page.locator(SELECTORS.topMenu)).toBeVisible();
        });


    test('P-02 | Check Books', async({page})=>{
        await test.step("Clicking on menu-books",async()=>{
            await page.locator(SELECTORS.topMenu).getByRole('link', {name: 'Books'}).click();
        });

        await test.step("Expect Heading, Url, Title ", async()=>{
            await expect( page.getByRole('heading', {name: 'Books'}) ).toBeVisible();
            await expect( page ).toHaveURL(`${Base_URL}/books`);
            await expect( page ).toHaveTitle('Demo Web Shop. Books');
        });
 
    });


    test('P-03 | Check Computers', async({page}) => {

        await test.step("Clicking on menu-computers",async()=>{

            await page.locator(SELECTORS.topMenu).getByRole('link', {name: 'Computers'}).click();
        });

        await test.step("Expect Heading, Url, Title",async()=>{

            await expect( page.getByRole('heading', {name: 'Computers'}) ).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/computers`);
            await expect(page).toHaveTitle('Demo Web Shop. Computers');
        });   
    });


    test('P-04 | Check Electronics', async({page})=>{

       await test.step("Clicking on menu- Electronics", async()=>{
            await page.locator(SELECTORS.topMenu).getByRole('link', {name: 'Electronics'}).click();
        });

       await test.step("Expect Heading, Url, Title", async()=>{

            await expect( page.getByRole('heading', {name: 'Electronics'}) ).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/electronics`);
            await expect(page).toHaveTitle('Demo Web Shop. Electronics');
        
        }); 
    });
    

    // test Check Apparel & Shoes
    test('P-05 | Check Apparel & Shoes', async({page})=>{

        await test.step("Clicking on menu- Apparel & Shoes", async()=>{
            await page.locator(SELECTORS.topMenu).getByRole('link', {name: "Apparel & Shoes"}).click();
        });

        await test.step("Expect Heading, Url, Title", async()=>{
            await expect(page.getByRole('heading',{name:'Apparel & Shoes'})).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/apparel-shoes`);
            await expect(page).toHaveTitle('Demo Web Shop. Apparel & Shoes');
        });
    });


    // test Check Digital downloads
    test('P-06 | Check Digital downloads', async({page})=>{

        await test.step("Clicking on menu- Digital downloads ", async()=>{
             await page.locator(SELECTORS.topMenu).getByRole('link', {name: 'Digital downloads'}).click();
        });

        await test.step("Expect Heading, Url, Title", async()=>{
            await expect(page.getByRole('heading', {name:'Digital downloads'})).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/digital-downloads`);
            await expect(page).toHaveTitle('Demo Web Shop. Digital downloads');
        });
    });


    // test Check Jewelry
    test('P-07 | Check Jewelry', async({page})=>{

        await test.step("Clicking on menu- Jewelry ", async()=>{
            await page.locator(SELECTORS.topMenu).getByRole("link", {name: 'Jewelry'}).click();
        });

       await test.step("Expect Heading, Url, Title", async()=>{
            await expect(page.getByRole('heading', {name:"Jewelry", exact: true})).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/jewelry`);
            await expect(page).toHaveTitle('Demo Web Shop. Jewelry');
        });
    });
    
    
    // test Check Gift Cards
    test("P-08 | Check Gift Cards", async({page})=>{

        await test.step("Clicking on menu- Gift Cards ", async()=>{
             await page.locator(SELECTORS.topMenu).getByRole('link', {name:"Gift Cards"}).click();
        });

        await  test.step("Expect Heading, Url, Title", async()=>{
             await expect(page.getByRole("heading", {name: "Gift Cards"})).toBeVisible();
             await expect(page).toHaveURL(`${Base_URL}/gift-cards`);
             await expect(page).toHaveTitle('Demo Web Shop. Gift Cards');

        });
    });


    // ------ Testing Dropdown Menus ------
    test('P-09 | Check Computers -> Desktops', async({page})=>{

        await test.step("Hovering on menu-Computers", async()=>{
            await page.locator(SELECTORS.topMenu).getByRole('link', {name: 'Computers'}).hover();
        });

        await test.step("Clicking on sublist - Desktop", async()=>{
            const submenu = page.locator(SELECTORS.subMenu).nth(0);
             await submenu.getByRole('link', {name: 'Desktop'}).click();
        });

        await test.step("Checking Desktops page", async()=>{
            await expect( page.getByRole('heading', {name: 'Desktops'}) ).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/desktops`);
            await expect(page).toHaveTitle("Demo Web Shop. Desktops");
        });
    });


    test('P-10 | Check Computers - Notebooks', async({page})=>{

        await test.step("Hovering on menu- Computers", async()=>{
            await page.locator(SELECTORS.topMenu).getByRole('link',{name:'Computers'}).hover();
        });

        await test.step("Clicking on sublist- Notebooks ", async()=>{
            const submenu = page.locator(SELECTORS.subMenu).nth(0);
            await submenu.getByRole('link',{name:'Notebooks'}).click();
        });

        await test.step("Checking Notebooks page", async()=>{
            await expect(page.getByRole('heading',{name:'Notebooks'})).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/notebooks`);
            await expect(page).toHaveTitle('Demo Web Shop. Notebooks');
        });     
    });


    // test Computers -> Accessories
    test("P-11 | Computers -> Accessories", async({page})=>{

        await test.step("Hovering on menu-Computers", async()=>{
            await page.locator(SELECTORS.topMenu).getByRole("link", {name:"Computers"}).hover();
        });

        await test.step("Clicking on sublist- Accessories", async()=>{
            const submenu = page.locator(SELECTORS.subMenu).nth(0);
            await  submenu.getByRole('link', {name:"Accessories"}).click();
        });

        await test.step("Checking Accessories page", async()=>{
            await expect(page.getByRole("heading", {name: 'Accessories'})).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/accessories`);
            await expect(page).toHaveTitle("Demo Web Shop. Accessories");
        }); 
    });


    test('P-12 | Check Electronics -> Camera, Photo', async({page})=>{

        await test.step("Hovering on menu- Electronics", async()=>{
            await page.locator(SELECTORS.topMenu).getByRole('link', {name:'Electronics'}).hover();
        });

        await test.step("Clicking on sublist- Camera, photo", async()=>{
            const submenu = page.locator(SELECTORS.subMenu).nth(1);
            await submenu.getByRole('link',{name:'Camera, photo'}).click();
        });

        await test.step("Checking Camera, photo page", async()=>{
            await expect(page.getByRole('heading',{name:'Camera, photo'})).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/camera-photo`);
            await expect(page).toHaveTitle('Demo Web Shop. Camera, photo');
        });
    });


    // test Cell Electronics phones
    test("P-13 | Check Electronics-> Cell phones", async({page})=>{

        await test.step("Hovering on menu- Electronics", async()=>{
            await  page.locator(SELECTORS.topMenu).getByRole("link",{name:'Electronics'}).hover();
        });

        await test.step("Clicking on sublist- Cell phones", async()=>{
            const submenu = page.locator(SELECTORS.subMenu).nth(1);
            await submenu.getByRole('link',{name:'Cell phones'}).click();
        });

        await test.step("Checking Cell phones page", async()=>{
            await expect(page.getByRole("heading",{name:'Cell phones', exact: true})).toBeVisible();
            await expect(page).toHaveURL(`${Base_URL}/cell-phones`);
            await expect(page).toHaveTitle('Demo Web Shop. Cell phones');
        });     
    });

});


test.describe("Menu Negative Scenarios", ()=>{

test.beforeEach(async({page})=>{
    await page.goto(Base_URL);
    });

test("N-01 | 'Fake Categories' exist on menu", async({page})=>{
    const fakeItem = page.locator(SELECTORS.topMenu).getByRole('link', {name:'Fake Categories'});
    await expect(fakeItem,'Fake Categories should not exist').toHaveCount(0);
    });

test("N-02 | Menu items should not be more than 7 ", async({page})=>{
    const menuLinks = page.locator(SELECTORS.menuLinks);
    const actualCount = await menuLinks.count();
    expect(actualCount,'Menu items should be less or equal than 7').toBeLessThanOrEqual(7);

    });
});

