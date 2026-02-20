
const LoginPage = require ('../pageobjects/login.page')

describe("Demo Test", () => {

    it("Login to heroku", async()=> {
        browser.url('https://the-internet.herokuapp.com/login')

        await LoginPage.login('tomsmith', 'SuperSecretPassword!')
        await LoginPage.checkMessage('You logged into a secure area!')

        // await $('#username').setValue('tomsmith')
        // await $('#password').setValue("SuperSecretPassword!")
        // await $('button[type="submit"]').click()
        // await $('#flash').getText()
        // await expect($('#flash')).toHaveText(expect.stringContaining('You logged into a secure area!'))

    })

})