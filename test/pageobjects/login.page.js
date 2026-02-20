
class LoginPage{
    /**
     * define selectors using getter methods
     */
    get inputUsername () {
        return $('#username');
    }

    get inputPassword () {
        return $('#password');
    }

    get btnSubmit () {
        return $('button[type="submit"]');
    }

    get loginMesage() {
       return $('#flash');
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    async checkMessage(msg) {
        await expect(this.loginMesage).toHaveText(expect.stringContaining(msg))
    }
}

module.exports = new LoginPage


