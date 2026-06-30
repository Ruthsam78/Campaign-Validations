const { test, expect } = require('@playwright/test');

test('Launch button is visible and clickable', async ({ page }) => {

    await page.goto('https://campaign-management-rose.vercel.app/');

    await page.getByRole('button', { name: 'Reset data' }).click();

    await page.getByRole('button', {name: 'Execution'}).click();

    const launchButton = page.getByRole('button',{ name: 'Launch' }).nth(1);

    await expect(launchButton).toBeVisible();

    await expect(launchButton).toBeEnabled();

    await launchButton.click();

});