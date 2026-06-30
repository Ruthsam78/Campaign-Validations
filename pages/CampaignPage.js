const { test, expect } = require('@playwright/test');

test('Create Campaign Successfully', async ({ page }) => {

    await page.goto('https://campaign-management-rose.vercel.app/');

    await page.getByRole('tab', { name: 'Execution' }).click();

    await page.locator('input').first().fill('Summer Sale 2026');

    await page.locator('select').nth(0).selectOption({ label: 'Email' });

    await page.locator('select').nth(1).selectOption({ label: 'Trial users' });

    await page.locator('select').nth(2).selectOption({ label: 'Send now' });

    await page.locator('textarea').fill('Special discounts available for all users.');

    await page.getByRole('button', {name: 'Estimate reach'}).click();

    await page.waitForTimeout(2000);

    await page.getByRole('button', {name: 'Create campaign'}).click();

    await expect(page.getByText('Summer Sale 2026')).toBeVisible();

});