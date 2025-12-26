'use client'

import { SlidersHorizontal } from 'lucide-react'

import { Dropdown, DropdownOption } from '@/components/ui/dropdown'
import { ProductFilter } from '@/types/product'

// Dropdown 1: Categorías principales de productos
const mainCategoryOptions: DropdownOption[] = [
  { value: 'all', label: 'All Products' },
  { value: 'components', label: 'Computer' },
  { value: 'monitors', label: 'Monitors' },
  { value: 'keyboards', label: 'Keyboards' },
  { value: 'headphones', label: 'Headphones' },
  { value: 'mice', label: 'Mice' },
  { value: 'routers', label: 'Routers' },
]

// Dropdown 2: Componentes específicos según categoría
const componentOptions: DropdownOption[] = [
  { value: 'all', label: 'All Components' },
  // Computer Components
  { value: 'cpu', label: 'CPU' },
  { value: 'gpu', label: 'GPU' },
  { value: 'ram', label: 'RAM' },
  { value: 'motherboard', label: 'Motherboard' },
  { value: 'storage', label: 'Storage' },
  { value: 'psu', label: 'Power Supply' },
  { value: 'cooling', label: 'Cooling' },
]

// Marcas de monitores
const monitorBrandOptions: DropdownOption[] = [
  { value: 'all', label: 'All Brands' },
  { value: 'samsung', label: 'Samsung' },
  { value: 'lg', label: 'LG' },
  { value: 'dell', label: 'Dell' },
  { value: 'asus', label: 'ASUS' },
  { value: 'acer', label: 'Acer' },
  { value: 'benq', label: 'BenQ' },
]

// Marcas de teclados
const keyboardBrandOptions: DropdownOption[] = [
  { value: 'all', label: 'All Brands' },
  { value: 'corsair', label: 'Corsair' },
  { value: 'logitech', label: 'Logitech' },
  { value: 'razer', label: 'Razer' },
  { value: 'keychron', label: 'Keychron' },
  { value: 'ducky', label: 'Ducky' },
  { value: 'steelseries', label: 'SteelSeries' },
]

// Dropdown 3: Rangos de precio
const priceOptions: DropdownOption[] = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-50', label: 'Under $50' },
  { value: '50-100', label: '$50 - $100' },
  { value: '100-200', label: '$100 - $200' },
  { value: '200-500', label: '$200 - $500' },
  { value: '500-1000', label: '$500 - $1,000' },
  { value: 'over-1000', label: 'Over $1,000' },
]

// Dropdown 4: Ordenar por ventas
const salesSortOptions: DropdownOption[] = [
  { value: 'default', label: 'Default' },
  { value: 'best-selling', label: 'Best Selling' },
  { value: 'worst-selling', label: 'Worst Selling' },
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
]

// Dropdown 5: Ofertas
const offerOptions: DropdownOption[] = [
  { value: 'all', label: 'All Products' },
  { value: 'on-sale', label: 'On Sale' },
  { value: 'clearance', label: 'Clearance' },
  { value: 'daily-deals', label: 'Daily Deals' },
  { value: 'bundle-offers', label: 'Bundle Offers' },
  { value: 'free-shipping', label: 'Free Shipping' },
]

// Dropdown 6: Todos los filtros (combinado)
const allFiltersOptions: DropdownOption[] = [
  { value: 'reset', label: 'Reset All Filters' },
  { value: 'in-stock', label: 'In Stock Only' },
  { value: 'featured', label: 'Featured Products' },
  { value: 'top-rated', label: 'Top Rated' },
  { value: 'new-arrivals', label: 'New Arrivals' },
  { value: 'eco-friendly', label: 'Eco-Friendly' },
]

interface SectionFiltersProductProperties {
  currentFilter: ProductFilter
  onFilterChange: (key: keyof ProductFilter, value: string) => void
  counts: Record<string, number>
}

export const SectionFiltersProduct = ({ currentFilter, onFilterChange, counts }: SectionFiltersProductProperties) => {
  // Helper to add counts to options
  const getOptionsWithCounts = (options: DropdownOption[], categoryKey?: string) => {
    return options.map((opt) => {
      // Logic: if opt.value is 'all', show total? Or just leave as is.
      // If categoryKey is provided (e.g. 'monitors'), we look up counts[opt.value] (e.g. counts['samsung'])
      // If no categoryKey, maybe we look up counts[opt.value] directly (e.g. counts['monitors'])

      let count = 0
      if (opt.value === 'all') return opt // Don't show count for 'All' for now, or sum up?

      // For main categories
      if (!categoryKey && counts[opt.value]) {
        count = counts[opt.value]
      }

      // For brands (when categoryKey is set)
      if (categoryKey && counts[opt.value]) {
        count = counts[opt.value]
      }

      return {
        ...opt,
        label: count > 0 ? `${opt.label} (${count})` : opt.label,
      }
    })
  }

  // Determinar qué opciones mostrar en el dropdown 2 según la categoría principal
  const getSubCategoryOptions = () => {
    switch (currentFilter.mainCategory) {
      case 'monitors': {
        return getOptionsWithCounts(monitorBrandOptions, 'monitors')
      }
      case 'keyboards': {
        return getOptionsWithCounts(keyboardBrandOptions, 'keyboards')
      }
      case 'components': {
        return componentOptions // No counts for these yet in my mock data logic
      }
      default: {
        return componentOptions
      }
    }
  }

  return (
    <section className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Grupo de Filtros Principales */}
      <div className="flex flex-1 flex-wrap gap-3">
        {/* Dropdown 1: Categoría principal */}
        <div className="w-full sm:w-auto">
          <Dropdown
            testId="filter-category"
            options={getOptionsWithCounts(mainCategoryOptions)}
            value={currentFilter.mainCategory}
            onChange={(value) => onFilterChange('mainCategory', value)}
            placeholder="Products"
            variant="primary"
            size="full"
            rounded="full"
          />
        </div>

        {/* Dropdown 2: Componentes/Marcas según categoría */}
        <div className="w-full sm:w-auto">
          <Dropdown
            testId="filter-component"
            options={getSubCategoryOptions()}
            value={currentFilter.component}
            onChange={(value) => onFilterChange('component', value)}
            placeholder="Components"
            variant="primary"
            size="full"
            rounded="full"
          />
        </div>

        {/* Dropdown 3: Precio */}
        <div className="w-full sm:w-auto">
          <Dropdown
            testId="filter-price"
            options={priceOptions}
            value={currentFilter.price}
            onChange={(value) => onFilterChange('price', value)}
            placeholder="Price"
            variant="primary"
            size="full"
            rounded="full"
          />
        </div>

        {/* Dropdown 4: Ordenar por ventas */}
        <div className="w-full sm:w-auto">
          <Dropdown
            testId="filter-sort"
            options={salesSortOptions}
            value={currentFilter.salesSort}
            onChange={(value) => onFilterChange('salesSort', value)}
            placeholder="Sort by Sales"
            variant="primary"
            size="full"
            rounded="full"
          />
        </div>

        {/* Dropdown 5: Ofertas */}
        <div className="w-full sm:w-auto">
          <Dropdown
            testId="filter-offer"
            options={offerOptions}
            value={currentFilter.offer}
            onChange={(value) => onFilterChange('offer', value)}
            placeholder="Offers"
            variant="primary"
            size="full"
            rounded="full"
          />
        </div>
      </div>

      {/* Botón de Todos los Filtros */}
      <div className="mt-4 w-full lg:mt-0 lg:w-auto max-lg:hidden">
        <Dropdown
          options={allFiltersOptions}
          value="reset" // Placeholder behavior
          onChange={() => {
            // Reset logic could go here if we passed a reset handler
            onFilterChange('mainCategory', 'all')
            onFilterChange('component', 'all')
            onFilterChange('price', 'all')
            onFilterChange('salesSort', 'default')
            onFilterChange('offer', 'all')
          }}
          placeholder="All Filters"
          variant="primary"
          size="full"
          rounded="full"
          iconLeft={<SlidersHorizontal className="h-4 w-4" />}
        />
      </div>
    </section>
  )
}
