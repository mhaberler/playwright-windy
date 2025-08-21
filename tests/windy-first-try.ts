
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.windy.com/plugins?48.205,16.380,5');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Windy: Install Windy plugin/);
});

test('find element containing text Traj', async ({ page }) => {
  await page.goto('https://www.windy.com/plugins?48.205,16.380,5');
  const trajElement = await page.getByText('Traj');
  await expect(trajElement).toBeVisible();
  await trajElement.click
});



test('click on the Install plugin button', async ({ page }) => {
  await page.getByRole('button', { name: /Install plugin/i }).click();
  // Optionally, add an assertion here to verify installation or result
});


// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
