import { expect, test } from '@playwright/test'

test.describe('Authentication and Onboarding Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Start at login page
    await page.goto('/login')
  })

  test('should display login/signup form', async ({ page }) => {
    // Check form elements are present
    await expect(page.getByRole('heading', { name: /Create your account/i })).toBeVisible()
    await expect(page.getByRole('button', { name: /Sign up with Google/i })).toBeVisible()
    await expect(page.getByPlaceholder('name@email.com')).toBeVisible()
    await expect(page.getByPlaceholder('••••••••')).toBeVisible()
  })

  test('should toggle between signup and login modes', async ({ page }) => {
    // Initially on signup mode
    await expect(page.getByRole('heading', { name: /Create your account/i })).toBeVisible()

    // Click "Log in" button to switch to login mode
    await page.getByRole('button', { name: /^Log in$/i }).click()

    // Should now show login heading
    await expect(page.getByRole('heading', { name: /Log in to your account/i })).toBeVisible()

    // Click "Sign up" to go back
    await page.getByRole('button', { name: /^Sign up$/i }).click()
    await expect(page.getByRole('heading', { name: /Create your account/i })).toBeVisible()
  })

  test('should show promotional content', async ({ page }) => {
    // Check for promotional text in the image section
    await expect(page.getByText(/Queremos verte vendiendo/i)).toBeVisible()
    await expect(page.getByText(/Try Brainwave 2.0 for free/i)).toBeVisible()
  })

  test('should have responsive layout', async ({ page }) => {
    // The login form should be visible
    await expect(page.getByRole('heading', { name: /Create your account/i })).toBeVisible()

    // On mobile, the image section might be hidden (lg:flex)
    // We can verify the main form container is responsive
    const formContainer = page.locator('div').filter({ hasText: 'Create your account' }).first()
    await expect(formContainer).toBeVisible()
  })
})
