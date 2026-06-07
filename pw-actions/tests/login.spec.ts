import {test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';


test("Login with valid credentials", async ({page}) =>{

    const loginPage  = new LoginPage(page);
    
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.assertLoginSuccess();
})

test("Login with invalid credentials", async ({page}) =>{

    const loginPage  = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('invalid_user', 'invalid_password');
    await loginPage.assertLoginFailure();
})
