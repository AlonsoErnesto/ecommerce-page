import { expect, test } from '@playwright/test'

test.describe('Navigation Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  const routes = [
    { name: 'Search', href: '/search' },
    { name: 'Films', href: '/films' },
    { name: 'Posts', href: '/posts' },
    { name: 'Messages', href: '/messages' },
    { name: 'Profile', href: '/profile' },
  ]

  for (const route of routes) {
    test(`debe navegar a ${route.name} al hacer click en el menú`, async ({ page }) => {
      // Find navigation button by accessible name (added in previous step)
      const navButton = page.getByRole('button', { name: route.name })
      await expect(navButton).toBeVisible()

      await navButton.click()

      // Verify URL changes
      await expect(page).toHaveURL(new RegExp(route.href))
    })
  }

  test('debe volver al Home desde otra página', async ({ page }) => {
    await page.goto('/profile')

    const homeButton = page.getByRole('button', { name: 'Home' })
    await homeButton.click()

    await expect(page).toHaveURL(/$/) // Match root URL (baseUrl + /)
  })
})
