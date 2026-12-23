// Key of a W3C WebDriver element reference, as returned by the findElement protocol commands
const ELEMENT_KEY = 'element-6066-11e4-a52e-4f735466cecf';

describe('Validate Find Element', () => {
    it('1 - Should find the elements', async () => {
        await browser.url('https://the-internet.herokuapp.com/tables');
        let tableObj = await browser.findElement('xpath', '//table[@id="table1"]');
        console.log('Table obj is: ', tableObj);
        let tableColumns = await browser.findElements('xpath', '//table[@id="table1"]/tbody/tr/td');
        console.log('Table columns found: ', tableColumns.length);
        expect(tableColumns.length).toBeGreaterThan(0);
        let struct = await browser.findElementsFromElement(tableObj[ELEMENT_KEY], 'xpath', './thead/tr/th');
        let headerText = await browser.getElementText(struct[0][ELEMENT_KEY]);
        console.log('Text returned as: ', headerText);
        expect(headerText).toBe('Last Name');
    });
});
