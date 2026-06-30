const { test, expect } = require('@playwright/test');

test('Create Campaign Successfully', async ({ page }) => {

    const campaignName = `Summer Sale ${Date.now()}`;

    await page.goto('https://campaign-management-rose.vercel.app/');

    await page.getByRole('button', { name: 'Reset data' }).click();

    await page.getByRole('button', { name: 'Execution' }).click();

    await page.getByRole('textbox', {name: 'Campaign name'}).fill(campaignName);

    await page.getByTestId('channel-select').selectOption('Email');

    await page.getByRole('combobox', {name: 'Audience segment'}).selectOption('trial-users');

    await page.getByRole('combobox', {name: 'Send mode'}).selectOption('now');

    await page.getByRole('textbox', {name: 'Message'}).fill('Special discounts available for all users.');

    await page.getByRole('button', {name: 'Estimate reach'}).click();

    await expect(page.getByRole('status')).toContainText('1840 recipients');

    await page.getByRole('button', {name: 'Create campaign'}).click();

    await expect(page.getByRole('alert')).toHaveText('');
});