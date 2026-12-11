import {Locator,Page} from "@playwright/test";
export class LoginPage{
    readonly page:Page;
    readonly usernameTextBox:Locator;
    readonly passwordTextBox :Locator;
    readonly loginButton:Locator;
    constructor(page:Page){
        this.page=page;
        this.usernameTextBox=page.getByPlaceholder("Username");
        this.passwordTextBox=page.getByPlaceholder("Password");
        this.loginButton=page.getByRole("button", { name: "Login" });
    }

async goToHrmPage(){
    await this.page.goto(process.env.BASE_URL as string);
}

async loginToHrm(username:string,password:string){
    await this.usernameTextBox.fill(username);
    await this.passwordTextBox.fill(password);
    await this.loginButton.click(); }

}
