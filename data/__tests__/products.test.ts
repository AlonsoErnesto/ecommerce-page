import { PRODUCTS } from '../products'

describe('Products Data', () => {
  it('should have products array', () => {
    expect(PRODUCTS).toBeDefined()
    expect(Array.isArray(PRODUCTS)).toBe(true)
  })

  it('should have at least 10 products', () => {
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(10)
  })

  it('should have valid product structure', () => {
    const product = PRODUCTS[0]

    expect(product).toHaveProperty('id')
    expect(product).toHaveProperty('title')
    expect(product).toHaveProperty('price')
    expect(product).toHaveProperty('description')
    expect(product).toHaveProperty('rating')
    expect(product).toHaveProperty('reviews')
    expect(product).toHaveProperty('imageSrc')
    expect(product).toHaveProperty('category')
  })

  it('should have unique product IDs', () => {
    const ids = PRODUCTS.map((p) => p.id)
    const uniqueIds = new Set(ids)

    expect(uniqueIds.size).toBe(PRODUCTS.length)
  })

  it('should have valid prices', () => {
    for (const product of PRODUCTS) {
      expect(product.price).toBeGreaterThan(0)
    }
  })

  it('should have valid ratings', () => {
    for (const product of PRODUCTS) {
      expect(product.rating).toBeGreaterThanOrEqual(0)
      expect(product.rating).toBeLessThanOrEqual(5)
    }
  })

  it('should have products in different categories', () => {
    const categories = new Set(PRODUCTS.map((p) => p.category))
    expect(categories.size).toBeGreaterThan(1)
  })

  it('should include headphones category', () => {
    const hasHeadphones = PRODUCTS.some((p) => p.category === 'headphones')
    expect(hasHeadphones).toBe(true)
  })
})
