import { expect, test } from '@playwright/experimental-ct-react'

import { Button } from '@/components/ui/button'

test.use({ viewport: { width: 500, height: 500 } })

test('Button - Renderizado Primary', async ({ mount }) => {
  const component = await mount(<Button variant="primary">Click me</Button>)
  await expect(component).toHaveText('Click me')
  await expect(component).toHaveClass(/bg-primary-500/)
})

test('Button - Renderizado Ghost', async ({ mount }) => {
  const component = await mount(<Button variant="ghost">Ghost Mode</Button>)
  await expect(component).toHaveClass(/bg-transparent/)
})

test('Button - Manejo de clicks', async ({ mount }) => {
  let clicked = false
  const component = await mount(<Button onClick={() => (clicked = true)}>Clickable</Button>)

  await component.click()
  expect(clicked).toBeTruthy()
})

test('Button - Estado Disabled', async ({ mount }) => {
  const component = await mount(<Button disabled>Disabled</Button>)

  await expect(component).toBeDisabled()
  await expect(component).toHaveClass(/disabled:opacity-50/)
})

test('Button - Animación Scale en Active', async ({ mount }) => {
  const component = await mount(<Button>Press me</Button>)
  await expect(component).toHaveClass(/active:scale-\[0.98\]/)
})
