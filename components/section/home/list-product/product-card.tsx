import { Heart, Star } from 'lucide-react'
import Image from 'next/image'

interface ProductCardProperties {
  title: string
  price: number
  description: string
  rating: number
  reviews: number
  imageSrc: string
}

export const ProductCard = ({ title, price, description, rating, reviews, imageSrc }: ProductCardProperties) => {
  return (
    <div className="group flex flex-col gap-4 cursor-pointer">
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F4F5F7] p-4">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <button className="absolute right-4 top-4 rounded-full bg-white p-2 transition-colors hover:bg-neutral-100">
          <Heart className="h-5 w-5 " />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-bold ">{title}</h3>
          <span className="text-lg font-bold ">${price.toFixed(2)}</span>
        </div>

        <p className="line-clamp-2 text-sm ">{description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={`h-4 w-4 ${
                index < Math.floor(rating) ? 'fill-green-500 text-green-500' : 'fill-neutral-200 text-neutral-200'
              }`}
            />
          ))}
          <span className="ml-1 text-xs font-medium ">({reviews})</span>
        </div>

        {/* Button */}
        <button className="mt-2 w-max rounded-full border px-6 py-2.5 text-sm font-medium  transition-colors hover:bg-neutral-700  cursor-pointer">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
