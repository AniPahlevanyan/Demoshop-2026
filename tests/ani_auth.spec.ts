import {test, expect , type Page} from '@playwright/test';

const BASE_URL = "https://demowebshop.tricentis.com";
const LOGIN_URL = `${BASE_URL}/login`;
const ACCOUNT_PAGE = `${BASE_URL}/customer/info`

const VALID_USER = {
    email : "anitestingss@gmail.com",
    password : "Krasotka888#",
}


const VALID_USER2 = {
    email : "ANITESTINGSS@gmail.com",
    password : "Krasotka888#",
}

const SELECTORS = {

    emailInput : '#Email',
    passwordInput : '#Password',
    loginButton: 'input.login-button',
    heading : '.page-title h1',
    rememberMeCheck : '#RememberMe',
    registerButton: 'input.register-button',
    header : '.header',
    logoutLink : '.ico-logout',
    validationError: '.validation-summary-errors',
    emailValidationError: '.field-validation-error'
};

 async function loginAs (page: Page, email: string, password: string){
    await page.locator(SELECTORS.emailInput).fill(email);
    await page.locator(SELECTORS.passwordInput).fill(password)
    await page.locator(SELECTORS.loginButton).click();
};

test.describe('Positive Scenarios', ()=>{

    test.beforeEach(async({page})=>{
        await page.goto(LOGIN_URL);
    });


    test('P-01| Login page loads correctly' , async({page})=>{
        await expect(page).toHaveURL(LOGIN_URL);
        await expect(page.locator(SELECTORS.heading)).toHaveText("Welcome, Please Sign In!");
        await expect(page.getByText("Welcome, Please Sign In!")).toBeVisible();
    });

    
    test('P02 | Login form contains all required fields', async({page})=> {

        await test.step("Login, password and email input should be visible", async()=>{
            await expect(page.locator(SELECTORS.emailInput), "email should be visible").toBeVisible();
            await expect(page.locator(SELECTORS.passwordInput), 'password should be visible').toBeVisible();
            await expect(page.locator(SELECTORS.loginButton), "login button should be visible").toBeVisible();
        });

        await test.step("Login, password and email input should be enabled", async()=>{
            await expect(page.locator(SELECTORS.emailInput), "emailInput should be enabled").toBeEnabled();
            await expect(page.locator(SELECTORS.passwordInput), "passwordInput should be enabled").toBeEnabled();
            await expect(page.locator(SELECTORS.loginButton), "LoginButton should be enabled").toBeEnabled();
        });
    });


    test('P03 | Login form contains "Remember me" checkbox', async({page})=> {

       await expect(page.locator(SELECTORS.rememberMeCheck), "RememberMe checkbox should be visible").toBeVisible(); 

    });


    test('P04 | "Forgot Password" link redirects to "Password recovery" page', async({page}) => {
        await page.getByRole("link", {name:'Forgot password?'}).click();
        await expect(page).toHaveURL("https://demowebshop.tricentis.com/passwordrecovery");
        await expect(page.getByRole("heading",{name:"Password recovery"})).toBeVisible();
        
    });


    test('P05 | "Register" link redirects to "Register" page', async({page})=> {
   
        await expect(page.locator(SELECTORS.registerButton)).toBeVisible();
        await page.getByRole("link", {name:"Register"}).click();
        await expect(page).toHaveURL('https://demowebshop.tricentis.com/register');
    });


    test('P06 | login with valid credentials', async({page})=>{

        await test.step("Login with valid credentials",async()=>{
            await page.locator(SELECTORS.emailInput).fill("anitestingss@gmail.com");
            await page.locator(SELECTORS.passwordInput).fill("Krasotka888#");
            await page.locator(SELECTORS.loginButton).click();
        });

        await test.step("Expect Login is successful",async()=>{
            await expect(page.locator(SELECTORS.header)).toContainText("anitestingss@gmail.com");
            await expect(page.locator(SELECTORS.header)).toContainText("Log out");
            await expect(page).toHaveURL(BASE_URL);
        });
        
    }); 

    
    test('P07 | Log out', async({page})=> {

        await test.step("Login", async()=>{
            await loginAs(page,"anitestingss@gmail.com", "Krasotka888#", );
       
        });

        await test.step("Log out", async()=>{
            await page.locator(SELECTORS.logoutLink).click();
        });

        await test.step("Expect Log out is successful", async()=>{
            await expect(page).toHaveURL(BASE_URL);
            await expect(page.locator(SELECTORS.header)).toContainText("Register");
            await expect(page.locator(SELECTORS.header)).toContainText("Log in");
            await expect(page.locator(SELECTORS.logoutLink)).toHaveCount(0);
        }); 
    });


    test('P-08 | Second login is succesful', async({page})=> {

        await test.step("First login", async()=>{
            await loginAs(page, "anitestingss@gmail.com", "Krasotka888#");
        });

        await test.step("Log out", async()=>{
            await page.locator(SELECTORS.logoutLink).click();
            await expect(page.locator(SELECTORS.logoutLink)).toHaveCount(0);
        });

        await test.step("Second Login", async()=>{
            await page.goto(LOGIN_URL);
            await loginAs(page,"anitestingss@gmail.com", "Krasotka888#", );
       
        });

        await test.step("Expect SEcond login is successful", async()=>{
            await expect(page.locator(SELECTORS.header)).toContainText("anitestingss@gmail.com");
            await expect(page.locator(SELECTORS.header)).toContainText("Log out");
            await expect(page).toHaveURL(BASE_URL);
        });

    });


    test('P-09 | Field Password hides entered password (type=password)', async({page})=>{
        await expect(page.locator(SELECTORS.passwordInput)).toHaveAttribute("type",'password');
    })


    test('P-010 | CheckBox "Remember me" we can check and uncheck', async({page})=>{
        await page.locator(SELECTORS.rememberMeCheck).check();
        await page.locator(SELECTORS.rememberMeCheck).uncheck();
    });
});


test.describe('Negative Scenatios', ()=>{

     test.beforeEach(async({page})=>{
        await page.goto(LOGIN_URL);
    });

    
    test('N-01 | Sending Empty form - should show validation error', async({page})=>{
        await loginAs(page, "","");
        await expect(page.locator(SELECTORS.validationError)).toContainText("No customer account found");

    });


    test('N-02 | Only Email - without password', async({page})=>{

        await test.step("Login without password",async()=>{
            await loginAs(page, VALID_USER.email, "");
        });

        await test.step("Expect URL and Error",async()=>{
            await expect(page.locator(SELECTORS.validationError)).toContainText("The credentials provided are incorrect");
            await expect(page).toHaveURL(LOGIN_URL);
        });

    });


    test('N-03 | Only Password - without email', async({page})=>{

        await test.step("Login without email", async()=>{
            await loginAs(page, "", VALID_USER.password);
        });

        await test.step("Expect URL and Error", async()=>{
            await expect(page.locator(SELECTORS.validationError)).toContainText('Login was unsuccessful. Please correct the errors and try again.');
            await expect(page).toHaveURL(LOGIN_URL);
        });
       
    });



    test('N-04 | Login with Invalid Email and invalid password', async({page})=>{

        await test.step("Login with invalid credentials", async()=>{
            await loginAs(page, 'anitestings@gmail.com', "Krasotka887#");
        });

        await test.step("Expect URL and Error", async()=>{
             await expect(page.locator(SELECTORS.validationError)).toContainText("No customer account found");
             await expect(page).toHaveURL(LOGIN_URL);
        });
        
    });


    test('N-05 | Login with Valid Email and invalid password', async({page})=>{

        await test.step("Login with invalid password", async()=>{
             await loginAs(page, VALID_USER.email, "Krasotka887#");
        });

        await test.step("Expect URL and Error", async()=>{
            await expect(page.locator(SELECTORS.validationError)).toContainText("The credentials provided are incorrect");
            await expect(page).toHaveURL(LOGIN_URL);
        });  
        
    });

    test('N-06 | Login with Invalid Email and valid password', async({page})=>{

        await test.step("Login with invalid email", async()=>{
            await loginAs(page,'anitestings@gmail.com', VALID_USER.password );
        });

        await test.step("Expect URL and Error", async()=>{
            await expect(page.locator(SELECTORS.validationError)).toContainText('Login was unsuccessful');
            await expect(page).toHaveURL(LOGIN_URL);
        });

    });


    test('N-07 | EMail without "@" - form is not sent', async({page})=>{

        await test.step("Login without '@' ", async()=>{
            await loginAs(page, "anitestingssgmail.com", VALID_USER.password);
        });

        await test.step("Expect URL and Error", async()=>{
            await expect(page.locator(SELECTORS.emailValidationError)).toContainText("Please enter a valid email address.");
            await expect(page).toHaveURL(LOGIN_URL);
        });

    });


    test('N-08 | EMail without domain - "user@"', async({page})=>{

        await test.step("Login without domain", async()=>{
            await loginAs(page,'anitestingss@', VALID_USER.password);
        });

        await test.step("Expect URL and Error", async()=>{
            await expect(page.locator(SELECTORS.emailValidationError)).toContainText("Please enter a valid email address.");
            await expect(page).toHaveURL(LOGIN_URL);
        });

    });


    test('N-09 | Valid Credentials with spaces in password', async({page})=>{
        await test.step("Login with spaces in password", async()=>{
            await loginAs(page, VALID_USER.email, ` ${VALID_USER.password} `);
        });

        await test.step("Expect URL and Error", async()=>{
            await expect(page.locator(SELECTORS.validationError)).toContainText("The credentials provided are incorrect");
            await expect(page).toHaveURL(LOGIN_URL);
        });

    });


    test('N-010 | Valid Email with uppercase characters', async({page})=>{
        const emailInUppercase = VALID_USER2.email.toUpperCase();

        await test.step("Login with uppercase email", async()=>{
            await loginAs(page, emailInUppercase, VALID_USER2.password);
        });

        await test.step("expect login is successful", async()=>{
             await expect(page).toHaveURL(BASE_URL);
        await expect(page.locator(SELECTORS.header)).toContainText('anitestingss@gmail.com');
        await expect(page.locator(SELECTORS.header)).toContainText("Log out");
        });
  
    });


    test('N-011 | An unauthorized user cannot access the account directly.', async({page})=>{
       await page.goto(ACCOUNT_PAGE);
       await expect(page).toHaveURL(/login/);

    });


    test('N--012 | After logging out authorized users dont have access to customer page', async({page})=>{

        await test.step("Successful login", async()=>{
             await loginAs(page, VALID_USER.email, VALID_USER.password);
        });

        await test.step("Go to account page", async()=>{
            await page.goto(ACCOUNT_PAGE);
            await expect(page).toHaveURL(ACCOUNT_PAGE);
        });

        await test.step("Log out", async()=>{
            await page.locator(SELECTORS.logoutLink).click();
        });

        await test.step("Go to account page without login", async()=>{
            await page.goto(ACCOUNT_PAGE);
            await expect(page).toHaveURL(/login/);
        });

    });
});



