describe('Validate Switch to iFrame', () => {
    it('1 - Should switch to iframe', async () => {
        // With WebDriver BiDi, browser.url() returns the page and frame() returns the iframe inside it
        const page = await browser.url('https://the-internet.herokuapp.com/iframe');
        await expect(page.$('#mce_0_ifr')).toBeExisting();
        const frame = await page.frame('#mce_0_ifr');
        const text = await frame.$('#tinymce').getText();
        console.log('Text inside the iframe: ', text);
        expect(text).toContain('Your content goes here.');
    });
});
