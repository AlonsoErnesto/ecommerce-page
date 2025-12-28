import { expect, test } from '@playwright/test'

test.describe('Product Filtering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should filter products by category', async ({ page }) => {
    // Wait for products to load
    await expect(page.locator('h3').first()).toBeVisible()

    // 1. Open "Main Category" dropdown
    const categoryButton = page.getByTestId('filter-category')
    await expect(categoryButton).toBeVisible()
    await categoryButton.click()

    // 2. Select "Monitors" from the options
    const monitorOption = page.getByRole('menuitem', { name: /Monitors/i })
    await expect(monitorOption).toBeVisible()
    await monitorOption.click()

    // 3. Verify filter applied
    await expect(categoryButton).toHaveText(/Monitors/)
  })

  test('should filter products by price', async ({ page }) => {
    // 1. Open "Price" dropdown
    const priceButton = page.getByTestId('filter-price')
    await expect(priceButton).toBeVisible()
    await priceButton.click()

    // 2. Select a price range
    const priceOption = page.getByRole('menuitem', { name: /Under \$50/i })
    await expect(priceOption).toBeVisible()
    await priceOption.click()

    // 3. Verify filter applied
    await expect(priceButton).toHaveText(/Under \$50/)
  })
})
