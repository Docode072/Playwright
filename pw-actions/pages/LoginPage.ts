import {expect, Locator, Page} from '@playwright/test';

export class LoginPage{

    constructor(private page : Page){}

    async goto(){
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username : string, password : string){
        await this.page.locator('#user-name').fill(username);
        await this.page.locator('#password').fill(password);
        await this.page.locator('#login-button').click();
    }

    async assertLoginSuccess(){
        await expect(this.page).toHaveURL('/inventory.html/i');
    }

    async assertLoginFailure(){
        await expect(this.page.locator('.error-button')).toBeVisible();
    }
}