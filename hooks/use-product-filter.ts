import { useMemo, useState } from 'react'

import { Product, ProductFilter } from '@/types/product'

// Helper for safe access
const getProductPrice = (p: Product) => p.price ?? 0

// 1. Matches Category
const matchesCategory = (product: Product, category: string) => {
  return category === 'all' || product.category === category
}

// 2. Matches Component/Brand
const matchesComponent = (product: Product, component: string) => {
  if (component === 'all') return true

  const value = component.toLowerCase()
  const brands = [
    'samsung',
    'lg',
    'dell',
    'asus',
    'acer',
    'benq',
    'corsair',
    'logitech',
    'razer',
    'keychron',
    'ducky',
    'steelseries',
  ]

  if (brands.includes(value)) {
    if (product.brand !== value) return false
  } else {
    // Fallback for generic component types
    if (!product.title.toLowerCase().includes(value) && product.category !== 'components') return false
  }
  return true
}

// 3. Matches Price
const matchesPrice = (product: Product, price: string) => {
  if (price === 'all') return true

  const p = getProductPrice(product)
  if (price === 'under-50' && p >= 50) return false
  if (price === '50-100' && (p < 50 || p > 100)) return false
  if (price === '100-200' && (p < 100 || p > 200)) return false
  if (price === '200-500' && (p < 200 || p > 500)) return false
  if (price === '500-1000' && (p < 500 || p > 1000)) return false
  if (price === 'over-1000' && p <= 1000) return false

  return true
}

// 4. Matches Offers
const matchesOffer = (product: Product, offer: string) => {
  return offer !== 'on-sale' || !!product.isOnSale
}

// 5. Sort Comparator
const getSortComparator = (sortType: string) => (a: Product, b: Product) => {
  if (sortType === 'best-selling') return (b.sales || 0) - (a.sales || 0)
  if (sortType === 'worst-selling') return (a.sales || 0) - (b.sales || 0)
  if (sortType === 'newest') {
    if (a.isNew === b.isNew) return 0
    return a.isNew ? -1 : 1
  }
  if (sortType === 'oldest') {
    if (a.isNew === b.isNew) return 0
    return a.isNew ? 1 : -1
  }
  return 0
}

export function useProductFilter(products: Product[]) {
  const [filter, setFilter] = useState<ProductFilter>({
    mainCategory: 'all',
    component: 'all',
    price: 'all',
    salesSort: 'default',
    offer: 'all',
  })

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        if (!matchesCategory(product, filter.mainCategory)) return false
        if (!matchesComponent(product, filter.component)) return false
        if (!matchesPrice(product, filter.price)) return false
        if (!matchesOffer(product, filter.offer)) return false
        return true
      })
      .toSorted(getSortComparator(filter.salesSort))
  }, [products, filter])

  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const p of products) {
      c[p.category] = (p.category in c ? c[p.category] : 0) + 1
      if (p.brand) {
        c[p.brand] = (p.brand in c ? c[p.brand] : 0) + 1
      }
    }
    return c
  }, [products])

  const handleFilterChange = (key: keyof ProductFilter, value: string) => {
    setFilter((previous) => ({ ...previous, [key]: value }))
  }

  return { filter, filteredProducts, counts, handleFilterChange }
}
