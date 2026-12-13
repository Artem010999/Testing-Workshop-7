const { test, expect } = require('@playwright/test');

// JS-TC-01 (негативный): количество выше допустимого для Melon Bike.
// Тест фиксирует поведение локальной версии Juice Shop: лимит 1 штука на товар.
// На публичном стенде (juiceshop.akto.io) при метке «Only 3 left» корзина принимала 5 штук —
// расхождение описано в README и docs/test-cases.md.

test('JS-TC-01: Melon Bike нельзя добавить сверх допустимого количества', async ({ page }) => {
  await page.goto('/#/search?q=bicycle');
  const welcome = page.getByRole('button', { name: 'Close Welcome Banner' });
  await welcome.waitFor({ state: 'visible', timeout: 5000 }).then(() => welcome.click()).catch(() => {});

  const melonAdd = page
    .locator('mat-card', { hasText: 'Melon Bike' })
    .getByRole('button', { name: 'Add to Basket' });

  await melonAdd.click();
  await melonAdd.click();
  await expect(
    page.getByText('You can order only up to 1 items of this product.')
  ).toBeVisible();

  await melonAdd.click();
  await melonAdd.click();

  await page.getByRole('button', { name: 'Show the shopping cart' }).click();
  await expect(page.getByText(/Total Price:\s*2999/)).toBeVisible();
  await expect(page.locator('app-purchase-basket')).toContainText('Melon Bike');
});
