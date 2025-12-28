import { expect, test } from '@playwright/experimental-ct-react'

import { Dropdown } from '@/components/ui/dropdown'

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
]

test.describe('Dropdown Component', () => {
  test('should render with placeholder', async ({ mount }) => {
    const component = await mount(<Dropdown options={options} placeholder="Select an option" />)
    await expect(component).toContainText('Select an option')
  })

  test('should display selected value', async ({ mount }) => {
    const component = await mount(<Dropdown options={options} value="option2" placeholder="Select" />)
    await expect(component).toContainText('Option 2')
  })

  test('should open dropdown menu on click', async ({ mount, page }) => {
    await mount(<Dropdown options={options} placeholder="Select" />)
    await page.getByRole('button', { name: 'Select' }).click()

    // Menu items should be visible
    await expect(page.getByRole('menuitem', { name: 'Option 1' })).toBeVisible()
    await expect(page.getByRole('menuitem', { name: 'Option 2' })).toBeVisible()
  })

  test('should render primary variant correctly', async ({ mount }) => {
    const component = await mount(<Dropdown options={options} variant="primary" placeholder="Primary" />)
    await expect(component.getByRole('button')).toHaveClass(/bg-neutral-900/)
  })

  test('should render secondary variant correctly', async ({ mount }) => {
    const component = await mount(<Dropdown options={options} variant="secondary" placeholder="Secondary" />)
    await expect(component.getByRole('button')).toHaveClass(/bg-white/)
  })

  test('should be disabled when disabled prop is true', async ({ mount, page }) => {
    await mount(<Dropdown options={options} disabled={true} placeholder="Disabled" />)
    const button = page.getByRole('button', { name: 'Disabled' })
    await expect(button).toBeDisabled()
  })

  test('should render with testId', async ({ mount, page }) => {
    await mount(<Dropdown options={options} testId="my-dropdown" placeholder="Test" />)
    await expect(page.getByTestId('my-dropdown')).toBeVisible()
  })
})
