const { test, expect } = require('@playwright/test');

test('Validate campaign name minimum length', async ({ page }) => {

    await page.goto('https://campaign-management-rose.vercel.app/');

    await page.getByRole('button', {name: 'Execution'}).click();

    await page.getByRole('textbox', {name: 'Campaign name'}).fill('ab');

    await page.getByTestId('channel-select').selectOption('Email');

    await page.getByRole('combobox', {name: 'Audience segment'}).selectOption('trial-users');

    await page.getByRole('combobox', {name: 'Send mode'}).selectOption('now');

    await page.getByRole('textbox', {name: 'Message'}).fill('Special discounts available for all users.');

    await page.getByRole('button', {name: 'Create campaign'}).click();

    await expect(page.getByRole('alert')).toContainText('between 3 and 80 characters');
});