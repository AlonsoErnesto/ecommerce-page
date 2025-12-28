import Image from 'next/image'

import { Button } from '@/components/ui/button'

export const SectionQuickPurchase = () => {
  return (
    <section className="flex w-full flex-col overflow-hidden rounded-2xl bg-gray-800 md:flex-row">
      <div className="flex flex-1 flex-col justify-center gap-6 p-8 md:p-12">
        <h2 className="text-3xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
          Grab upto 50% off on <br className="hidden md:block" />
          selected Headphones
        </h2>
        <Button
          rounded="full"
          className="w-fit cursor-pointer px-10 text-lg font-semibold "
          size="lg"
          variant="secondary"
        >
          Buy Now
        </Button>
      </div>
      <div className="relative flex min-h-[250px] flex-1 items-center justify-center  md:min-h-full max-xl:hidden">
        <Image
          src="/images/general/headphones.png"
          alt="Premium Headphones"
          width={400}
          height={400}
          className="object-contain p-6 transition-transform hover:scale-105"
        />
      </div>
    </section>
  )
}
