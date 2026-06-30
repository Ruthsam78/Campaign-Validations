const { test, expect } = require('@playwright/test');

test('Verify estimate reach API response', async ({ page }) => {

    await page.goto('https://campaign-management-rose.vercel.app/');

    await page.getByRole('button', { name: 'Execution' }).click();

    await page.getByRole('textbox', {name: 'Campaign name'}).fill('Summer Sale 2026');

    await page.getByTestId('channel-select').selectOption('Email');

    await page.getByRole('combobox', {name: 'Audience segment'}).selectOption('trial-users');

    const responsePromise = page.waitForResponse(
        response =>
            response.url().includes('/estimate') &&
            response.status() === 200
    );

    await page.getByRole('button', {name: 'Estimate reach'}).click();

    const response = await responsePromise;

    expect(response.status()).toBe(200);
});