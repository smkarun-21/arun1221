exports.loginpage = class loginpage {

    constructor(page) {
        this.page = page;
        this.loginlink= '#login2';
        this.userNameInput = '#loginusername';
        this.passwordInput = '#loginpassword';
        this.loginBtn = '//button[text()="Log in"]';

    }

    async gotourl() {
        await this.gotourl('https://www.demoblaze.com/');
    };

    async login(username,password) {
        await this.locator(this.loginlink).click();
        await this.locator(this.userNameInput).fill(UserName);
        await this.locator(this.passwordInput).fill(PassWord);
        await this.locator(this.loginBtn).click();
    }
}