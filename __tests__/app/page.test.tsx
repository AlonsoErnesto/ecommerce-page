import { render, screen } from '@testing-library/react'

import Page from '@/app/(protected)/(home)/page'

// Mock child components
jest.mock('@/sections/home/section-filters-product', () => ({
  SectionFiltersProduct: () => <div data-testid="section-filters" />,
}))
jest.mock('@/sections/home/section-list-product', () => ({
  SectionListProduct: () => <div data-testid="section-list" />,
}))
jest.mock('@/sections/home/section-quick-purchase', () => ({
  SectionQuickPurchase: () => <div data-testid="section-quick-purchase" />,
}))

describe('Home Page', () => {
  it('renders correctly', () => {
    render(<Page />)
    expect(screen.getByTestId('section-filters')).toBeInTheDocument()
    expect(screen.getByTestId('section-list')).toBeInTheDocument()
  })
})
