'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

import { ItemNav } from '@/components/layout/navbar-main/item-nav'
import { Navigation } from '@/consts/navigation'

export const NavbarMain = () => {
  return (
    <motion.div
      initial={{ x: '-100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        opacity: { duration: 0.3 },
      }}
      className="w-20 h-screen bg-slate-500 sticky top-0"
    >
      <div className="relative top-0 left-0 w-full h-24 grid justify-center content-end">
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={45}
          height={45}
          className="object-contain"
          priority
          placeholder="blur"
          blurDataURL="/images/logo.png"
          loading="eager"
        />
      </div>
      <div className="flex items-center justify-center h-full bg-neutral-900 -mt-24 border-r border-neutral-700">
        <div className="flex flex-col gap-5 w-full">
          {Navigation.map((item) => (
            <ItemNav key={item.id} item={item} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
