module.exports = class LoginPage {

    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#userEmail');
        this.passwordInput = page.locator('#userPassword');
        this.loginButton = page.locator('#login');
    }

    async goto() {
      await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }
    
    async validlogin( EmailValue, PasswordValue) {
        await this.usernameInput.fill(EmailValue);
        await this.passwordInput.fill(PasswordValue);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}
//module.exports = {'LoginPage': LoginPage};