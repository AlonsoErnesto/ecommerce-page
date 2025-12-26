export interface Product {
  id: number
  title: string
  price: number
  description: string
  rating: number
  reviews: number
  imageSrc: string
  category: 'components' | 'monitors' | 'keyboards' | 'headphones' | 'mice' | 'routers'
  brand?: string
  sales?: number
  isNew?: boolean
  isOnSale?: boolean
}

export type ProductFilter = {
  mainCategory: string
  component: string
  price: string
  salesSort: string
  offer: string
}
