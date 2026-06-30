const { test, expect } = require('@playwright/test');

test('Channel filter dropdown is functional', async ({ page }) => {

    await page.goto('https://campaign-management-rose.vercel.app/');

    await page.getByRole('button', { name: 'Execution' }).click();

    const filterDropdown = page.getByTestId('channel-filter');

    await expect(filterDropdown).toBeVisible();

    await filterDropdown.selectOption('Email');
    
    await expect(filterDropdown).toHaveValue('Email');
});