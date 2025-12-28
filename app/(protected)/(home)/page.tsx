'use client'

// import SectionCreatePost from '@/sections/home/section-create-post'
import { PRODUCTS } from '@/data/products'
import { useProductFilter } from '@/hooks/use-product-filter'
import { SectionFiltersProduct } from '@/sections/home/section-filters-product'
import { SectionListProduct } from '@/sections/home/section-list-product'
import { SectionQuickPurchase } from '@/sections/home/section-quick-purchase'

// Metadata is now in metadata.ts to support client component fast refresh

export default function Home() {
  const { filter, filteredProducts, counts, handleFilterChange } = useProductFilter(PRODUCTS)

  return (
    <div className="flex flex-col gap-10 py-10 px-4 md:px-10 max-w-7xl mx-auto">
      <SectionQuickPurchase />
      <SectionFiltersProduct currentFilter={filter} onFilterChange={handleFilterChange} counts={counts} />
      <SectionListProduct products={filteredProducts} />
      {/* <SectionCreatePost /> */}
    </div>
  )
}
