import { AnimatePresence, motion } from 'framer-motion'

import { ProductCard } from '@/components/section/home/list-product/product-card'
import { Product } from '@/types/product'

interface SectionListProductProperties {
  products: Product[]
}

export const SectionListProduct = ({ products = [] }: SectionListProductProperties) => {
  return (
    <section className="w-full">
      <h2 className="mb-8 text-2xl font-bold">Popular Products ({products.length})</h2>
      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <AnimatePresence mode="popLayout">
          {products.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard
                title={product.title}
                price={product.price}
                description={product.description}
                rating={product.rating}
                reviews={product.reviews}
                imageSrc={product.imageSrc}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {products.length === 0 && (
        <div className="flex w-full justify-center py-20">
          <p className="text-gray-500">No products found for the selected filters.</p>
        </div>
      )}
    </section>
  )
}
