import {test, expect} from '@playwright/test';


const CATEGORY_URL = 'https://demowebshop.tricentis.com/books';
const BASE_URL = 'https://demowebshop.tricentis.com';


const SELECTORS = {};



test.describe('Positive Scenarios', ()=>{


    test.beforeEach(async({page})=>{
          await page.goto(CATEGORY_URL);
    });


    test('Add and Remove Product from shopping cart', async ({ page }) => {


        await test.step('Click on "Add to Cart" button', async()=>{
            await page.getByRole('button', { name: 'Add to cart' }).first().click();
        });


        await test.step('Expect Success message', async()=>{
            await expect(page.getByText('The product has been added to')).toBeVisible();
        });

        await test.step('Expect Product in Shopping cart', async()=>{
            await page.getByRole('link', { name: 'Shopping cart (1)' }).hover();
            await expect(page.getByRole('link', { name: 'item(s)' })).toBeVisible();
            await expect(page.getByText('Sub-Total:')).toBeVisible();
        });

        await test.step('Click on "Go to cart"', async()=>{
            await page.getByRole('button', { name: 'Go to cart' }).click();
        });

        await test.step('Remove Product from shopping cart', async()=>{
            await page.locator('input[name="removefromcart"]').check();
            await page.getByRole('button', { name: 'Update shopping cart' }).click();
        });


         await test.step('Expect shopping cart is empty', async()=>{
            await expect(page.getByText('Your Shopping Cart is empty!')).toBeVisible();
        });
      

        
    });


    test('Add Product and Estimate shipping and Checkout - with in login', async({page})=>{


        await test.step('Login with valid credentials', async()=>{
            await page.goto(`${BASE_URL}/login`);

            await page.getByRole('textbox', { name: 'Email:' }).fill('haykabelyan1@gmail.com');
            await page.getByRole('textbox', { name: 'Password:' }).fill('123456');
            await page.getByRole('button', { name: 'Log in' }).click();

            await expect(page.getByRole('link', { name: 'haykabelyan1@gmail.com' })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
        });

        
        await test.step('Clear shopping cart before test', async()=>{
            await page.goto(`${BASE_URL}/cart`);
            const removeCheckboxes = page.locator('input[name="removefromcart"]');
            if (await removeCheckboxes.count() > 0) {
                await removeCheckboxes.check();
                await page.getByRole('button', { name: 'Update shopping cart' }).click();
                await expect(page.getByText('Your Shopping Cart is empty!')).toBeVisible();
            }
        });


        await test.step('Go to Category Page', async()=>{
            await page.goto(CATEGORY_URL);
        })


        await test.step('Click on "Add to Cart" button and Expect Success', async()=>{
            await page.getByRole('button', { name: 'Add to cart' }).first().click();
            await expect(page.getByText('The product has been added to')).toBeVisible();
            await expect(page.getByRole('link', { name: 'Shopping cart (1)' })).toBeVisible();
        });



        await test.step('Expect Shopping cart panel & Go to cart page', async()=>{

            const shoppingPanel = page.locator('.mini-shopping-cart');

            await page.getByRole('link', { name: 'Shopping cart (1)' }).hover();
            await expect(shoppingPanel.getByRole('link', { name: '1 item(s)' })).toBeVisible();
            await expect(shoppingPanel.getByText('Quantity: 1')).toBeVisible();
            await expect(shoppingPanel.getByText('Sub-Total:')).toBeVisible();
            await expect(shoppingPanel.getByRole('button', { name: 'Go to cart' })).toBeVisible();


            await page.getByRole('button', { name: 'Go to cart' }).click();
            await expect(page.locator('h1')).toHaveText('Shopping cart');
        });


        await test.step('Fill Required Data and checkout', async()=>{
                await page.getByLabel('Country:').selectOption('4');
                await page.getByRole('textbox', { name: 'Zip / postal code:' }).fill('0091');
                await page.getByRole('button', { name: 'Estimate shipping' }).click();

                await expect(page.getByText('Next Day Air (0.00)')).toBeVisible();
                await expect(page.getByText('Ground (0.00)')).toBeVisible();
                await expect(page.getByText('2nd Day Air (0.00)')).toBeVisible();
                await expect(page.getByText('In-Store Pickup (0.00)')).toBeVisible();
                
                await expect(page.getByText('Sub-Total:', { exact: true })).toBeVisible();
                await expect(page.getByText('Shipping:')).toBeVisible();
                await expect(page.getByText('Tax:')).toBeVisible();
                await expect(page.getByText('Total:').nth(3)).toBeVisible();
                await expect(page.locator('#termsofservice')).toBeVisible();
                await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

                await page.locator('#termsofservice').check();
                await page.getByRole('button', { name: 'Checkout' }).click();
        });

        
        await test.step('Expect Checkout', async()=>{
            await expect(page.locator('h1')).toHaveText('Checkout');
            await expect(page).toHaveURL(`${BASE_URL}/onepagecheckout`);
            await expect(page).toHaveTitle(/Checkout/);
        });

        
        await test.step('Billing address', async()=>{
            const billingSection = page.locator('#opc-billing');
            await expect(billingSection.getByRole('heading', { name: 'Billing address' })).toBeVisible();
            await billingSection.getByRole('button', { name: 'Continue' }).click();
        });

        await test.step('Shipping address and method', async()=>{
            const shippingSection = page.locator('#opc-shipping');
            await expect(shippingSection.getByRole('heading', { name: 'Shipping address' })).toBeVisible();
            await expect(shippingSection.getByRole('paragraph').filter({ hasText: 'In-Store Pickup' })).toBeVisible();
            await shippingSection.getByRole('checkbox', { name: 'In-Store Pickup' }).check();
            await shippingSection.getByRole('button', { name: 'Continue' }).click();
        });
        
        
        await test.step('Order with credit cart', async()=>{
            await page.getByRole('radio', { name: 'Credit Card Credit Card' }).check();
            await page.getByRole('button', { name: 'Continue' }).click();
        
            await page.getByRole('textbox', { name: 'Cardholder name' }).fill('Hayk Abelyan');
            await page.getByRole('textbox', { name: 'Card number' }).fill('4242 4242 4242 4242');
            await page.getByRole('textbox', { name: 'Card code' }).fill('777');
            await page.locator('#ExpireYear').selectOption('2027');
            await page.getByRole('button', { name: 'Continue' }).click();

            await expect(page.getByText('Email: haykabelyan1@gmail.com')).toBeVisible();
            await expect(page.getByText('Phone:')).toBeVisible();
            await expect(page.getByText('Fax:')).toBeVisible();
            await expect(page.getByText('Զ․ Քանաքեռցու 11, բն 12', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Computing and Internet' })).toBeVisible();
   
            await expect(page.locator('#checkout-confirm-order-load').getByText('1', { exact: true })).toBeVisible();
            await expect(page.getByText('Shipping Method', { exact: true })).toBeVisible();
            await expect(page.locator('#checkout-confirm-order-load').getByText('In-Store Pickup', { exact: true })).toBeVisible();
            await page.getByRole('button', { name: 'Confirm' }).click();

            await expect(page.getByRole('heading', { name: 'Thank you' })).toBeVisible();
            await expect(page.getByText('Your order has been')).toBeVisible();
            await expect(page.getByText('Order number:')).toBeVisible();
            await expect(page.getByText('Your order has been successfully processed!')).toBeVisible();
            await page.getByRole('button', { name: 'Continue' }).click();
            
            await expect(page).toHaveURL(BASE_URL);
            await expect(page.getByRole('link', { name: 'Shopping cart (0)' })).toBeVisible();
        });


       

       

    });


    test("Order with 'Unit Price' method", async({page})=>{

        await test.step("login", async()=>{
            await page.goto(`${BASE_URL}/login`);
            await page.getByRole('textbox', { name: 'Email:' }).fill('anitestingss@gmail.com');
            await page.getByRole('textbox', { name: 'Password:' }).fill('Krasotka888#');
            await page.getByRole('button', { name: 'Log in' }).click();
  
        });

        await test.step("Expect login is successful", async()=>{
            await expect(page.getByRole('link', { name: 'anitestingss@gmail.com' })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();

        });


        await test.step("Update shopping cart", async()=>{
             await page.goto(`${BASE_URL}/cart`);
                const removeCheckboxes = page.locator('input[name="removefromcart"]');
                if (await removeCheckboxes.count() > 0) {
                await removeCheckboxes.check();
                await page.getByRole('button', { name: 'Update shopping cart' }).click();
                await expect(page.getByText('Your Shopping Cart is empty!')).toBeVisible();
        }
        });


        await test.step("Add first item to shopping cart and expect it is done ", async()=>{
             await page.goto(CATEGORY_URL);
        
                await page.getByRole('button', { name: 'Add to cart' }).first().click();
                await expect(page.getByText('The product has been added to')).toBeVisible();
                await expect(page.getByRole('link', { name: 'Shopping cart (1)' })).toBeVisible();
        });

        await test.step("Expect 'Shopping panel' is visible with all areas", async()=>{
             const shoppingPanel = page.locator('.mini-shopping-cart');

                await page.getByRole('link', { name: 'Shopping cart (1)' }).hover();
                await expect(shoppingPanel.getByText('Unit price:')).toBeVisible();
                await expect(shoppingPanel.getByText('Quantity:')).toBeVisible();
                await expect(shoppingPanel.getByText('Sub-Total:')).toBeVisible();
                await expect(shoppingPanel.getByRole('button', { name: 'Go to cart' })).toBeVisible();
                await shoppingPanel.getByRole('button', { name: 'Go to cart' }).click();
        });


        await test.step("Estimate shipping and expect all areas are right", async()=>{
             await page.getByRole('textbox', { name: 'Zip / postal code:' }).fill('0097');

                await page.getByRole('button', { name: 'Estimate shipping' }).click();
                await expect(page.getByText('Ground (0.00)')).toBeVisible();
                await expect(page.getByText('Next Day Air (0.00)')).toBeVisible();
                await expect(page.getByText('2nd Day Air (0.00)')).toBeVisible();
                await expect(page.getByText('In-Store Pickup (0.00)')).toBeVisible();
                await expect(page.getByText('Sub-Total:', { exact: true })).toBeVisible();
                await expect(page.getByText('10.00').nth(4)).toBeVisible();
                await expect(page.getByText('Shipping:')).toBeVisible();
                await expect(page.getByText('0.00', { exact: true }).first()).toBeVisible();
                await expect(page.getByText('Tax:')).toBeVisible();
                await expect(page.locator('span').filter({ hasText: /^0\.00$/ })).toBeVisible();
                await expect(page.getByText('Total:').nth(3)).toBeVisible();
                await expect(page.getByRole('strong').filter({ hasText: '10.00' })).toBeVisible();
                await expect(page.getByText('I agree with the terms of')).toBeVisible();
                await page.locator('#termsofservice').check();
        });


        await test.step("Go to checkout and select 'Billing adress' ", async()=>{
                await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
                await page.getByRole('button', { name: 'Checkout' }).click();
                await expect(page.locator('div').nth(5)).toBeVisible();
                await expect(page.getByRole('heading', { name: 'Billing address' })).toBeVisible();
                await page.getByLabel('Select a billing address from').selectOption('');
        });

        await test.step("Add all the details and click to continue", async()=>{
                await expect(page.getByRole('textbox', { name: 'First name:' })).toBeVisible();
                await expect(page.getByRole('textbox', { name: 'Last name:' })).toBeVisible();
                await expect(page.getByRole('textbox', { name: 'Email:' })).toBeVisible();
                await expect(page.getByLabel('Country:')).toBeVisible();
                await page.getByLabel('Country:').selectOption('4');
                await page.getByRole('textbox', { name: 'City:' }).click();
                await page.getByRole('textbox', { name: 'City:' }).fill('Yerevan');
                await page.getByRole('textbox', { name: 'Address 1:' }).click();
                await page.getByRole('textbox', { name: 'Address 1:' }).fill('Nazarbekyan');
                await page.getByRole('textbox', { name: 'Zip / postal code:' }).click();
                await page.getByRole('textbox', { name: 'Zip / postal code:' }).fill('0097');
                await page.getByRole('textbox', { name: 'Phone number:' }).click();
                await page.getByRole('textbox', { name: 'Phone number:' }).fill('055567567');
                await page.getByRole('textbox', { name: 'Fax number:' }).click();
                await page.getByRole('textbox', { name: 'Fax number:' }).fill('123456');
                await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
                await page.getByRole('button', { name: 'Continue' }).click();
        });

        await test.step("Check 'in store pickup and shipping method' and type to continue", async()=>{
                await expect(page.getByText('In-Store Pickup')).toBeVisible();
                await expect(page.getByLabel('Select a shipping address')).toBeVisible();
                await page.getByRole('button', { name: 'Continue' }).click();
                await expect(page.getByText('Ground (0.00)')).toBeVisible();
                await expect(page.getByRole('heading', { name: 'Shipping method' })).toBeVisible();
                await expect(page.getByText('Ground (0.00)')).toBeVisible();
                await page.getByRole('button', { name: 'Continue' }).click();
        });

        await test.step("Select payment method 'COD' and click to continue", async()=>{
                await expect(page.getByRole('heading', { name: 'Payment method' })).toBeVisible();
                await expect(page.getByRole('radio', { name: 'Cash On Delivery (COD) (7.00' })).toBeVisible();
                await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
                await page.getByRole('button', { name: 'Continue' }).click();
                await expect(page.getByRole('heading', { name: 'Payment information' })).toBeVisible();
                await expect(page.getByText('You will pay by COD')).toBeVisible();
                await page.getByRole('button', { name: 'Continue' }).click();
                await expect(page.getByRole('heading', { name: 'Confirm order' })).toBeVisible();
        });

        await test.step("Expect correct datas on 'Billing adress' and payment method", async()=>{

            const confirmOrder = page.locator('#checkout-confirm-order-load');
            const orderReview = confirmOrder.locator('.order-review-data');
                await expect(orderReview.getByText('Billing Address', { exact: true })).toBeVisible();
                await expect(orderReview.getByText('An Test').first()).toBeVisible();
                await expect(orderReview.getByText('Email: anitestingss@gmail.com').first()).toBeVisible();
                await expect(orderReview.getByText('Phone: 055567567')).toBeVisible();
                await expect(orderReview.getByText('Fax: 123456', { exact: true })).toBeVisible();
                await expect(orderReview.getByText('Nazarbekyan').first()).toBeVisible();
                await expect(orderReview.getByText('Yerevan ,').first()).toBeVisible();
                await expect(orderReview.getByText('Armenia').first()).toBeVisible();
                await expect(orderReview.getByText('Payment Method', { exact: true })).toBeVisible();
                await expect(orderReview.getByText('Cash On Delivery (COD)', { exact: true })).toBeVisible();
        });

        await test.step("Expect all datas in 'shipping adress and shipping method' are correct", async()=>{
             const confirmOrder = page.locator('#checkout-confirm-order-load');
            const orderReview = confirmOrder.locator('.order-review-data');
                await expect(orderReview.getByText('Shipping Address', { exact: true })).toBeVisible();
                await expect(orderReview.getByText('An Test').nth(1)).toBeVisible();
                await expect(orderReview.getByText('Email: anitestingss@gmail.com').nth(1)).toBeVisible();
                await expect(orderReview.getByText('Phone: 055577577')).toBeVisible();
                await expect(orderReview.getByText('Fax: 1234567')).toBeVisible();
                await expect(orderReview.getByText('Nazarbekyan').nth(1)).toBeVisible();
                await expect(orderReview.getByText('Yerevan ,').nth(1)).toBeVisible();
                await expect(orderReview.getByText('Armenia').nth(1)).toBeVisible();
                await expect(orderReview.getByText('Shipping Method', { exact: true })).toBeVisible();
                await expect(orderReview.getByText('Ground', { exact: true })).toBeVisible();

        });

        await test.step("check 'confirm order data' and click 'confirm' ", async()=>{
             const confirmOrder = page.locator('#checkout-confirm-order-load');
            const orderReview = confirmOrder.locator('.order-review-data');
                await expect(confirmOrder.getByRole('link', { name: 'Computing and Internet' })).toBeVisible();
                await expect(confirmOrder.getByRole('columnheader', { name: 'Price' })).toBeVisible();
                await expect(confirmOrder.getByRole('columnheader', { name: 'Qty.' })).toBeVisible();
                await expect(confirmOrder.getByRole('columnheader', { name: 'Total' })).toBeVisible();
                await expect(confirmOrder.getByRole('cell', { name: '10.00' }).first()).toBeVisible();
                await expect(confirmOrder.getByRole('cell', { name: '1', exact: true })).toBeVisible();

                await expect(
                    confirmOrder.getByRole('row', { name: 'Sub-Total: 10.00' })
                ).toBeVisible();
                await expect(
                    confirmOrder.getByRole('row', { name: 'Shipping: (Ground) 0.00' })
                ).toBeVisible();
                await expect(
                    confirmOrder.getByRole('row', {
                        name: 'Payment method additional fee: 7.00',
                    })
                ).toBeVisible();
                await expect(
                    confirmOrder.getByRole('row', { name: 'Tax: 0.00' })
                ).toBeVisible();
                await expect(
                    confirmOrder.getByRole('row', { name: 'Total: 17.00' })
                ).toBeVisible();

                await page.getByRole('button', { name: 'Confirm' }).click();
        });

        await test.step("Expect 'Thank you page' and datas are correct", async()=>{
                await expect(page.getByRole('heading', { name: 'Thank you' })).toBeVisible();
                await expect(page.getByText('Your order has been')).toBeVisible();
                await expect(page.getByText('Order number:')).toBeVisible();
                await expect(page.getByRole('link', { name: 'Click here for order details.' })).toBeVisible();
                await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
        });

        await test.step("Continue on 'thank you' page and expect that there is no item on shopping cart", async()=>{
                await page.getByRole('button', { name: 'Continue' }).click();
                await expect(page.getByRole('link', { name: 'anitestingss@gmail.com' })).toBeVisible();
                await expect(page.getByRole('link', { name: 'Shopping cart (0)' })).toBeVisible();
        });

       
    });

});






test.describe('Negative Scenarios', ()=>{

});

