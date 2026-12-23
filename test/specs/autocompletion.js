describe('Validate webdriverio autocompletion', () => {
    it('1 - Auto completion shall work as expected', async () => {
        // jsconfig.json loads the WebdriverIO types: typing "browser." or "$(" in the editor lists the commands
        await browser.url('https://webdriver.io');
        await expect(browser).toHaveTitle(expect.stringContaining('WebdriverIO'));
    });
});
