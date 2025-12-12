import { render, screen } from '@testing-library/react'

import Page from '@/app/page'

describe('Home Page', () => {
  it('renders correctly', () => {
    render(<Page />)
    expect(screen.getByText(/hello/i)).toBeInTheDocument()
  })
})
