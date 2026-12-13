const { test, expect } = require('@playwright/test');

test('JS-TC-02: гость добавляет Apple Juice в пустую корзину', async ({ page }) => {
  await page.goto('/#/search');
  await page.getByRole('button', { name: 'Close Welcome Banner' }).click();

  const cart = page.getByRole('button', { name: 'Show the shopping cart' });
  await expect(cart.getByText('0', { exact: true })).toBeVisible();

  const productName = 'Apple Juice (1000ml)';
  await page
    .locator('mat-card', { hasText: productName })
    .getByRole('button', { name: 'Add to Basket' })
    .click();

  await expect(cart.getByText('1', { exact: true })).toBeVisible();
  await cart.click();

  const productRow = page.getByRole('row').filter({ hasText: productName });
  await expect(productRow.getByRole('cell', { name: '1', exact: true })).toBeVisible();
  await expect(page.locator('#price')).toHaveText('Total Price: 1.99¤');
  await expect(page.getByRole('button', { name: 'Checkout' })).toBeEnabled();
});
