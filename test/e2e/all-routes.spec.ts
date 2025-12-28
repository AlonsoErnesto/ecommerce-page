import { expect, test } from '@playwright/test'

const protectedRoutes = [
  { path: '/', name: 'Home' },
  { path: '/search', name: 'Search' },
  { path: '/films', name: 'Films' },
  { path: '/posts', name: 'Posts' },
  { path: '/messages', name: 'Messages' },
  { path: '/profile', name: 'Profile' },
]

test.describe('Protected Routes Accessibility', () => {
  test.describe.configure({ mode: 'parallel' })

  for (const route of protectedRoutes) {
    test(`should load ${route.name} page at ${route.path}`, async ({ page }) => {
      await page.goto(route.path)

      // Page should load successfully
      await expect(page).toHaveURL(route.path)

      // Navbar should be present on all protected pages
      await expect(page.getByRole('button', { name: 'Home' })).toBeVisible()

      // Page should not show error messages
      const errorText = page.getByText(/error|404|not found/i)
      await expect(errorText).not.toBeVisible()
    })
  }

  test('should maintain navigation state across routes', async ({ page }) => {
    // Start at home
    await page.goto('/')

    // Navigate through all routes
    for (const route of protectedRoutes.slice(1)) {
      await page.getByRole('button', { name: route.name }).click()
      await expect(page).toHaveURL(route.path)

      // Verify the navbar is still visible after navigation
      await expect(page.getByRole('button', { name: 'Home' })).toBeVisible()
    }
  })

  test('should have consistent navbar across all routes', async ({ page }) => {
    for (const route of protectedRoutes) {
      await page.goto(route.path)

      // All navigation items should be present
      await expect(page.getByRole('button', { name: 'Home' })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Search' })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Films' })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Posts' })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Messages' })).toBeVisible()
    }
  })
})
