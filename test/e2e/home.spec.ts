import { expect, test } from '@playwright/test'

test.describe('Home Page UI & Animations', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('debe mostrar los botones principales correctamente', async ({ page }) => {
    // Verificar botón "Guardar cambios" (Primary)
    const saveButton = page.getByRole('button', { name: 'Guardar cambios' })
    await expect(saveButton).toBeVisible()
    await expect(saveButton).toHaveClass(/bg-primary-500/)
    await expect(saveButton).toHaveClass(/rounded-full/)

    // Verificar botón "Cargando" con spinner
    const loadingButton = page.getByRole('button', { name: 'Cargando' })
    await expect(loadingButton).toBeVisible()
  })

  test('el botón de carga debe tener la animación de spinner', async ({ page }) => {
    const spinner = page.locator('.animate-spin')
    await expect(spinner).toBeVisible()

    // Verificar que tiene la clase que define la animación
    await expect(spinner).toHaveClass(/animate-spin/)
  })

  test('interacción con botones (hover effects)', async ({ page }) => {
    const saveButton = page.getByRole('button', { name: 'Guardar cambios' })

    // Verificar estado inicial

    // Verificar pseudo-clase hover (Playwright puede forzar estados pero visual test es mejor para esto)
    // Aquí verificamos clases de utilidad de Tailwind para hover
    await expect(saveButton).toHaveClass(/hover:scale-\[1.01\]/)
    await expect(saveButton).toHaveClass(/hover:opacity-90/)
  })
})
