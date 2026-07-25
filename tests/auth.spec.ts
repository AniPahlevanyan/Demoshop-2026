import {test, expect, type Page } from "@playwright/test";
import { describe } from "node:test";
const Base_URL = "https://demowebshop.tricentis.com";
const LOGIN_URL = `${Base_URL}/login`;
const ACCOUNT_Page = `${Base_URL}/customer/info`;
const VALID_USER = {
    email:"anitestingss@gmail.com",
    password:"Krasotka888#"
};

const VALID_USER2 = {
email: "ANITESTINGSS@gmail.com",
password:"Krasotka888#"
};

const SELECTORS = {
emailInput: "#Email",
passwordInput: "#Password",
loginButton:"input.login-button",
heading:".page-title h1",
rememberMeCheck:"#RememberMe",
registerButton:".register-button",
header:".header",
logoutLink:".ico-logout",
validationError:".validation-summary-errors",
emailValidationError:".field-validation-error"
};

// async function loginAs(page: Page, email: string, password: string)=>{
// await page.locator(SELECTORS.emailInput).fill(email)
// };

async function loginAs(page:Page, email:string, password:string ){
        await page.locator(SELECTORS.emailInput).fill(email);
        await page.locator(SELECTORS.passwordInput).fill(password);
        await page.locator(SELECTORS.loginButton).click();
};

test.describe('Positive Scenarios', ()=>{
    test.beforeEach(async({page})=>{
        await page.goto(LOGIN_URL);
    });




test('test', async ({ page }) => {

    await test.step("Login with valid credentials", async()=>{
        await page.getByRole('textbox', { name: 'Email:' }).fill('anitestingss@gmail.com');
        await page.getByRole('textbox', { name: 'Password:' }).fill('Krasotka888#');
        await page.getByRole('button', { name: 'Log in' }).click();
    });

    await test.step("expect email and Log out visibility", async()=>{
        await expect(page.getByRole('link', { name: 'anitestingss@gmail.com' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    });

 

  
});

    test("P-01 | Login page loading correctly", async({page})=>{

        await expect(page).toHaveURL(LOGIN_URL);
        await expect(page.getByText("Welcome, Please Sign In!")).toBeVisible();
        await expect(page.locator(SELECTORS.heading)).toHaveText('Welcome, Please Sign In!')
    });


    test("P-02 | Form contains all required fields ", async({page})=>{

        await expect(page.locator(SELECTORS.emailInput), "Email field should be displayed").toBeVisible();
        await expect(page.locator(SELECTORS.passwordInput), "Password field should be displayed").toBeVisible();
        await expect(page.locator(SELECTORS.loginButton), "loginButton should be displayed").toBeVisible();
        await expect(page.locator(SELECTORS.emailInput), 'email field should be enabled').toBeEnabled();
        await expect(page.locator(SELECTORS.passwordInput), 'password field should be enabled').toBeEnabled();
        await expect(page.locator(SELECTORS.loginButton), 'Login button should be enabled').toBeEnabled();
    });


    test("P-03 | Form contain 'Remember me?' checkbox ", async({page})=>{
        await expect(page.locator(SELECTORS.rememberMeCheck), 'Remember me checkbox should be present').toBeVisible();
    });


    test("P-04 | link 'Forgot password?' redirect to password recovery page ", async({page})=>{
        //Homework
        await page.getByRole('link', {name:'Forgot password?'}).click();
        await expect(page).toHaveURL('https://demowebshop.tricentis.com/passwordrecovery');
        await expect(page.getByRole('heading', {name:'Password recovery'})).toBeVisible();  
    });


    test("P-05 | link 'Register' redirect to registration page ", async({page})=>{
        //homework
        await expect(page.locator(SELECTORS.registerButton)).toBeVisible();
        //await page.getByRole('link', {name:'Register'}).click();
        await page.locator(SELECTORS.registerButton).click();
        await expect(page).toHaveURL('https://demowebshop.tricentis.com/register');

    });


    test('P-06 | Login with valid credentials ', async({page})=>{
        await test.step('fill valid credentials and login', async()=>{
            // await page.locator(SELECTORS.emailInput).fill('anitestingss@gmail.com');
            // await page.locator(SELECTORS.passwordInput).fill('Krasotka888#');
            // await page.locator(SELECTORS.loginButton).click();

            await loginAs(page, 'anitestingss@gmail.com', 'Krasotka888#');
            });

        await test.step('Expect login is successful', async()=>{
            await expect(page).toHaveURL(Base_URL);
            await expect(page.locator(SELECTORS.header)).toContainText('anitestingss@gmail.com');
            await expect(page.locator(SELECTORS.header)).toContainText("Log out");
            });
    });


    test("p-07 | Logout ", async({page})=>{
        await test.step('fill valid credentials and login', async()=>{
            await loginAs(page, 'anitestingss@gmail.com', 'Krasotka888#');
            });

            await test.step("Click on 'Log out' link", async()=>{
                await page.locator(SELECTORS.logoutLink).click();
            });

            await test.step('User redirect to homepage', async()=>{
                await expect(page).toHaveURL(Base_URL);
                await expect(page.locator(SELECTORS.logoutLink)).toHaveCount(0);
            });
    });


    test('P-08 | Double login is successful', async({page})=>{
       await  test.step('Login with valid credentials', async()=>{
        await page.goto(LOGIN_URL);
        await loginAs(page, "anitestingss@gmail.com", "Krasotka888#");
        });

        await test.step('Expect login is successful', async()=>{
            await expect(page).toHaveURL(Base_URL);
            await expect(page.locator(SELECTORS.header)).toContainText("anitestingss@gmail.com");
            await expect(page.locator(SELECTORS.header)).toContainText("Log out");
        });

        await test.step("Logout", async()=>{
            await page.locator(SELECTORS.logoutLink).click();
        });

         await test.step("Expect logout is successful", async()=>{
            await expect(page).toHaveURL(Base_URL);
            await expect(page.locator(SELECTORS.logoutLink)).toHaveCount(0);
        });

        await test.step("Second login with valid credentials", async()=>{
            await page.goto(LOGIN_URL);
            await loginAs(page, 'anitestingss@gmail.com', 'Krasotka888#');
        });

        await test.step("Expect Second login is successful", async()=>{
            await expect(page).toHaveURL(Base_URL);
            await expect(page.locator(SELECTORS.header)).toContainText('anitestingss@gmail.com');
            await expect(page.locator(SELECTORS.header)).toContainText('Log out');
        });

        await test.step("logout", async()=>{
            await page.locator(SELECTORS.logoutLink).click();
        });

        await test.step("Expect  second logout is successful", async()=>{
            await expect(page).toHaveURL(Base_URL);
            await expect(page.locator(SELECTORS.logoutLink)).toHaveCount(0);
        });







    });


    test("P-09| Field password hides entered password (type = password)", async({page})=>{
        const passwordInput = page.locator(SELECTORS.passwordInput);
        await expect(passwordInput, 'type of password field should be password').toHaveAttribute('type', 'password');
    });


    test('P-010 | Checkbox  "Remember me" we can  checkand uncheck', async({page})=>{
        const rememberMe = page.locator(SELECTORS.rememberMeCheck);
        await test.step("Check the checkbox", async()=>{
            await rememberMe.check();
            await expect(rememberMe).toBeChecked();
        });
        await test.step("UnCheck the checkbox", async()=>{
            await rememberMe.uncheck();
            await expect(rememberMe).not.toBeChecked();
        });
    });
});

test.describe('Negative scenarios', ()=>{
    test.beforeEach(async({page})=>{
        await page.goto(LOGIN_URL);
    });


    test('N-01 | Sending empty form should show validation error', async({page})=>{
        await test.step('Click to "Log in" without filling required fields', async()=>{
            await page.locator(SELECTORS.loginButton).click();
        });

        await test.step('Expect we stay on /login and display error message', async()=>{
            await expect(page).toHaveURL(LOGIN_URL);
            await expect(page.locator(SELECTORS.validationError)).toContainText('Login was unsuccessful. Please correct the errors and try again.');
        });

    });


    test("N-02 | Only email without password ", async({page})=>{

        await test.step('Login without password', async()=>{
            await loginAs(page, "anitestingss@gmail.com", "");
        });

        await test.step('Expect URL and error text', async()=>{
            await expect(page, "Incorrect URL").toHaveURL(LOGIN_URL);
            await expect(page.locator(SELECTORS.validationError), 'Error message is not visible').toContainText('The credentials provided are incorrect');
        });
    });


    test("N-03 | Only password without email ", async({page})=>{
        await test.step('Login without email', async()=>{
           await loginAs(page, "", "Krasotka888#");
        });

        await test.step("Expect URL and error text", async()=>{
            await expect(page).toHaveURL(LOGIN_URL);
            await expect(page.locator(SELECTORS.validationError), 'Error message is not visible').toContainText("No customer account found");
        });
    });


    test('N-04 | login with invalid email and invalid password ', async({page})=>{

        await test.step('Login with invalid email and invalid password', async()=>{
            await loginAs(page, "anitestings@gmail.com","Krasotka887#" );
        });

        await test.step('Expect URL and error text', async()=>{
            await expect(page).toHaveURL(LOGIN_URL);
            await expect(page.locator(SELECTORS.validationError), 'Error message is not visible').toContainText('No customer account found');
        });
    });


    test('N-05 | Login with valid email and invalid password', async({page})=>{
        await test.step('Login with invalid password', async()=>{
            await loginAs(page, "anitestingss@gmail.com", "Krasotka887#");
        });

        await test.step('Expect URL and error text', async()=>{
            await expect(page).toHaveURL(LOGIN_URL);
            await expect(page.locator(SELECTORS.validationError), 'Error message is not visible').toContainText('The credentials provided are incorrect');
        });
    });


    test('N-06 | Login with invalid email and valid password', async({page})=>{
        await test.step('Login with invalid email', async()=>{
           await loginAs(page, "anitesstigss@gmail.com", "Krasotka888#");
        });

        await test.step('Expect URL and error text', async()=>{
            await expect(page).toHaveURL(LOGIN_URL);
            await expect(page.locator(SELECTORS.validationError), 'Error message is not visible').toContainText("No customer account found");
        });
    });


    test('N-07 | Email without "@" form is not sent', async({page})=>{
        await test.step("Enter email without '@'", async()=>{
            await loginAs(page, "anitestingssgmail.com", "Krasotka888#");
        });

        await test.step('Expect URL and error text', async()=>{
            await expect(page).toHaveURL(LOGIN_URL);
            await expect(page.locator(SELECTORS.emailValidationError)).toContainText('Please enter a valid email address.');
        });
    });


    test('N-08 | Enter email without domain "gmail.com" ', async({page})=>{
            await test.step('Enter email withou "gmail.com"', async()=>{
                await loginAs(page, "anitestingss@", "Krasotka888#");
            });

            await test.step('Expect URL and error text', async()=>{
                await expect(page).toHaveURL(LOGIN_URL);
                await expect(page.locator(SELECTORS.emailValidationError)).toContainText('Please enter a valid email address');
            });
        });


        test("N-09 | Valid credentials with spaces in password", async({page})=>{

            await test.step('Login', async()=>{
                await loginAs(page, VALID_USER.email, ` ${VALID_USER.password} `);
            });

            await test.step('Expect URL and Error message', async()=>{
                await expect(page).toHaveURL(LOGIN_URL);
                await expect(page.locator(SELECTORS.validationError)).toContainText('The credentials provided are incorrect');
            });
        });


        test("N-010 | Valid email  with uppercase characters", async({page})=>{
            const emailInUppercase = VALID_USER2.email.toUpperCase();

            await test.step("Login", async()=>{
               loginAs(page, emailInUppercase, VALID_USER2.password);
            });

            await test.step("Expect URL, email and log out links", async()=>{
               await expect(page).toHaveURL(Base_URL);
               await expect(page.locator(SELECTORS.header)).toContainText('anitestingss@gmail.com');
               await expect(page.locator(SELECTORS.header)).toContainText('Log out');
               
            });
        });


        test('N-011 | An unauthorised user cannot access  account directly', async({page})=>{

            await test.step("", async()=>{
                await page.goto(ACCOUNT_Page);
            });

            await test.step("", async()=>{
                 await expect(page).toHaveURL(/login/);
            }); 
        });


        test("N-012 | Authorised user cannot access to account page after log out ", async({page})=>{
            await test.step("Login with valid credentials", async()=>{
                await loginAs(page, VALID_USER.email, VALID_USER.password);
            });

            await test.step('Go to account page', async()=>{
                await page.goto(ACCOUNT_Page);
            });

             await test.step('expect account page URL', async()=>{
                await expect(page).toHaveURL(ACCOUNT_Page);
            });

             await test.step('Log out', async()=>{
                await page.locator(SELECTORS.logoutLink).click();
            });

            await test.step('Try to go to account page unauthorised user', async()=>{
                await page.goto(ACCOUNT_Page);
                await expect(page).toHaveURL(/login/);
            });
        });
});

