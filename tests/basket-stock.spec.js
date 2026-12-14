const { test, expect } = require('@playwright/test');

// JS-TC-01 (негативный): количество выше допустимого для Melon Bike.
// Тест фиксирует поведение локальной версии Juice Shop: лимит 1 штука на товар.
// В карточке при этом стоит метка «Only 3 left» — это наблюдение описано в README и docs/test-cases.md.
// Ожидаемым считаем локальное поведение (решение команды).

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
  const bikeRow = page.getByRole('row').filter({ hasText: 'Melon Bike' });
  await expect(bikeRow.getByRole('cell', { name: '1', exact: true })).toBeVisible();
  await expect(page.getByText(/Total Price:\s*2999/)).toBeVisible();
});
