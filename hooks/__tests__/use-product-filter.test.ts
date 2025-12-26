import { act, renderHook } from '@testing-library/react'

import { Product } from '@/types/product'

import { useProductFilter } from '../use-product-filter'

// Mock data
const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Gaming Laptop',
    category: 'computers',
    brand: 'asus',
    price: 1200,
    sales: 100,
    isNew: true,
    isOnSale: false,
    image: '/test.jpg',
    description: 'Test desc',
    reviews: 10,
    rating: 4.5,
    stock: 5,
  },
  {
    id: 2,
    title: 'Mechanical Keyboard',
    category: 'components',
    brand: 'corsair',
    price: 150,
    sales: 50,
    isNew: false,
    isOnSale: true,
    image: '/test.jpg',
    description: 'Test desc',
    reviews: 5,
    rating: 4,
    stock: 10,
  },
  {
    id: 3,
    title: 'Gaming Mouse',
    category: 'components',
    brand: 'logitech',
    price: 40,
    sales: 200,
    isNew: false,
    isOnSale: false,
    image: '/test.jpg',
    description: 'Test desc',
    reviews: 20,
    rating: 4.8,
    stock: 15,
  },
]

describe('useProductFilter', () => {
  it('should return all products by default', () => {
    const { result } = renderHook(() => useProductFilter(mockProducts))
    expect(result.current.filteredProducts).toHaveLength(3)
  })

  it('should filter by main category', () => {
    const { result } = renderHook(() => useProductFilter(mockProducts))

    act(() => {
      result.current.handleFilterChange('mainCategory', 'computers')
    })

    expect(result.current.filteredProducts).toHaveLength(1)
    expect(result.current.filteredProducts[0].title).toBe('Gaming Laptop')
  })

  it('should filter by brand/component', () => {
    const { result } = renderHook(() => useProductFilter(mockProducts))

    act(() => {
      result.current.handleFilterChange('component', 'corsair')
    })

    expect(result.current.filteredProducts).toHaveLength(1)
    expect(result.current.filteredProducts[0].brand).toBe('corsair')
  })

  it('should filter by price range (under-50)', () => {
    const { result } = renderHook(() => useProductFilter(mockProducts))

    act(() => {
      result.current.handleFilterChange('price', 'under-50')
    })

    expect(result.current.filteredProducts).toHaveLength(1)
    expect(result.current.filteredProducts[0].price).toBe(40)
  })

  it('should sort by sales (best-selling)', () => {
    const { result } = renderHook(() => useProductFilter(mockProducts))

    act(() => {
      result.current.handleFilterChange('salesSort', 'best-selling')
    })

    expect(result.current.filteredProducts[0].sales).toBe(200) // Mouse
    expect(result.current.filteredProducts[1].sales).toBe(100) // Laptop
    expect(result.current.filteredProducts[2].sales).toBe(50) // Keyboard
  })

  it('should sort by newest', () => {
    const { result } = renderHook(() => useProductFilter(mockProducts))

    act(() => {
      result.current.handleFilterChange('salesSort', 'newest')
    })

    expect(result.current.filteredProducts[0].isNew).toBe(true)
  })
})
