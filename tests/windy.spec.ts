import { test, expect } from '@playwright/test';



test('test', async ({ page }) => {
  // Listen for all console events and handle errors
  page.on('console', msg => {
    if (msg.type() === 'error')
      console.log(`Error text: "${msg.text()}"`);
  });
  await page.goto('https://www.windy.com/?48.205,16.380,5');
  await page.locator('a').filter({ hasText: 'Menu' }).click();
  await page.getByText('Install Windy Plugin').click();
  await page.getByRole('heading', { name: 'Traj' }).click();
  await page.getByText('Install plugin').click();
  await page.getByText('Open plugin').click();
  await page.locator('#plugin-windy-plugin-traj').getByText('Menu').click();
  await page.getByText('▷ Select Levels').click();
  await page.getByText('30ft', { exact: true }).click();
  await page.getByText('2000ft').click();
  await page.locator('#selectlevels').getByText('800h').click();
  await page.getByText('▷ Settings').click();
  await page.locator('#setting-setdur').getByRole('slider').fill('120');
  await page.getByText('▷ Select Models').click();
  await page.getByText('ecmwfgfsiconEuiconiconD2namConushrrrConusnems').click();
  await page.getByText('Start', { exact: true }).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByText('gpx').click()
  ]);
  const downloadPath = await download.path();
  console.log('Downloaded file path:', downloadPath);
});