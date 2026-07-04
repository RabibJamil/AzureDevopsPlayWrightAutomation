const { test, expect } = require('@playwright/test');

test('Navigate to Rahul Shetty Academy', async ({ page }) => {
  // Go to the website
  await page.goto('https://rabibjamildevops-hpgraee2djcqdea2.centralus-01.azurewebsites.net/webapp/');

  // Verify the page title contains "Rahul Shetty Academy"
  await expect(page).toHaveTitle(/Rabib Jamil DevOps Learning/);
});
