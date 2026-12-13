const { test, expect } = require('@playwright/test');

// JS-TC-04: переход корзины 1 → 0 после удаления единственной позиции.

async function addAppleJuiceAndOpenBasket(page) {
  await page.goto('/#/search');
  const welcome = page.getByRole('button', { name: 'Close Welcome Banner' });
  await welcome.waitFor({ state: 'visible', timeout: 5000 }).then(() => welcome.click()).catch(() => {});
  await page
    .locator('mat-card', { hasText: 'Apple Juice (1000ml)' })
    .getByRole('button', { name: 'Add to Basket' })
    .click();
  await page.getByRole('button', { name: 'Show the shopping cart' }).click();
  await expect(page.getByText(/Total Price:\s*1\.99/)).toBeVisible();
}

test('JS-TC-04: удаление единственной позиции возвращает пустую корзину', async ({ page }) => {
  await addAppleJuiceAndOpenBasket(page);

  // В строке товара три кнопки без подписи: минус, плюс, корзина (третья).
  const basket = page.locator('app-purchase-basket');
  await basket.locator('button.mdc-icon-button:not([aria-label])').nth(2).click();

  await expect(page.locator('mat-card', { hasText: 'Apple Juice (1000ml)' })).toHaveCount(0);
  await expect(page.getByText(/Total Price:\s*0/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Checkout' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Show the shopping cart' })).toContainText('0');
});
