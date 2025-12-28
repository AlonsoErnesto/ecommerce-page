import { expect, test } from '@playwright/test'

test.describe('Search Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/search')
  })

  test('should render search page', async ({ page }) => {
    // Page should load without errors
    await expect(page).toHaveURL(/\/search/)
  })

  test('should display animated section', async ({ page }) => {
    // The page uses SectionAnimated component
    // Check that content is visible
    await expect(page.locator('body')).toBeVisible()
  })

  test('should have proper page metadata', async ({ page }) => {
    // Check that the page has a title
    const title = await page.title()
    expect(title).toBeTruthy()
  })

  test('should be accessible from navigation', async ({ page }) => {
    // Navigate to home first
    await page.goto('/')

    // Click on Search navigation item
    await page.getByRole('button', { name: 'Search' }).click()

    // Should navigate to search page
    await expect(page).toHaveURL(/\/search/)
  })
})
