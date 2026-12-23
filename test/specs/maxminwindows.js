describe('Validate Max and Min Windows', () => {
    it('1 - Should Max and Min the Window', async () => {
        const page = await browser.url('https://webdriver.io');
        await browser.maximizeWindow();
        await browser.pause(5000);
        // macOS only lets the focused window go fullscreen. The specs running in parallel take the focus,
        // and leaving the maximized size drops it too: restore a normal size, then focus the window
        await browser.setWindowSize(1200, 900);
        await page.activate();
        await browser.fullscreenWindow();
        await browser.pause(5000);
        await browser.minimizeWindow();
        await browser.pause(5000);
    });
});