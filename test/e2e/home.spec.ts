import { expect, test } from '@playwright/test'

test.describe('Home Page UI & Animations', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('debe mostrar los botones principales correctamente', async ({ page }) => {
    // Verificar botón "Buy Now" (Secondary in current implementation)
    const buyNowButton = page.getByRole('button', { name: 'Buy Now' })
    await expect(buyNowButton).toBeVisible()
    await expect(buyNowButton).toHaveClass(/rounded-full/)
  })

  test('interacción con el banner principal', async ({ page }) => {
    const buyNowButton = page.getByRole('button', { name: 'Buy Now' })
    await expect(buyNowButton).toBeVisible()
  })

  test('should display product filters', async ({ page }) => {
    // Check that all filter dropdowns are visible
    await expect(page.getByTestId('filter-category')).toBeVisible()
    await expect(page.getByTestId('filter-component')).toBeVisible()
    await expect(page.getByTestId('filter-price')).toBeVisible()
    await expect(page.getByTestId('filter-sort')).toBeVisible()
    await expect(page.getByTestId('filter-offer')).toBeVisible()
  })

  test('should display product list with count', async ({ page }) => {
    // Check for "Popular Products" heading with count
    await expect(page.getByRole('heading', { name: /Popular Products/i })).toBeVisible()

    // At least one product card should be visible
    await expect(page.locator('h3').first()).toBeVisible()
  })

  test('should show product cards with Add to Cart button', async ({ page }) => {
    // Wait for products to load
    await expect(page.locator('h3').first()).toBeVisible()

    // Check for "Add to Cart" buttons
    const addToCartButtons = page.getByRole('button', { name: 'Add to Cart' })
    await expect(addToCartButtons.first()).toBeVisible()
  })

  test('should display product information', async ({ page }) => {
    // Wait for products to load
    await expect(page.locator('h3').first()).toBeVisible()

    // Products should have prices displayed (check at least one)
    await expect(page.getByText(/\$/).first()).toBeVisible()

    // Products should have ratings (stars)
    const stars = page.locator('.fill-green-500')
    await expect(stars.first()).toBeVisible()
  })
})
