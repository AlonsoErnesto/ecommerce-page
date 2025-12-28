'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

import { ItemNav } from '@/components/layout/navbar-main/item-nav'
import { Navigation } from '@/consts/navigation'

export const NavbarMain = () => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        opacity: { duration: 0.3 },
      }}
      className="fixed z-50 
        /* Mobile Styles: Floating Bottom Pill */
        bottom-5 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] h-20 rounded-3xl
        /* Desktop Styles: Sidebar */
        md:translate-x-0 md:left-0 md:top-0 md:bottom-auto md:w-20 md:h-screen md:rounded-none
        bg-transparent pointer-events-none md:pointer-events-auto"
    >
      {/* Logo Container - Hidden on Mobile */}
      <div className="hidden md:grid relative top-0 left-0 w-full h-24 justify-center content-end bg-slate-500">
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={45}
          height={45}
          className="object-contain"
          priority
          blurDataURL="data:image/png;base64,L8G8s.RQ3wx[cujMt7W}%QogM[s9"
          loading="eager"
        />
      </div>

      {/* Navigation Container */}
      <div
        className="
        flex items-center justify-center 
        w-full h-full 
        bg-neutral-900/90 backdrop-blur-md border border-neutral-700/50 
        pointer-events-auto
        /* Mobile: Rounded & Shadow */
        rounded-3xl shadow-2xl shadow-black/50
        /* Desktop: Full Height Sidebar */
        md:h-screen md:w-full md:rounded-none md:shadow-none md:border-none md:border-r md:border-neutral-700 md:bg-neutral-900
        md:-mt-24 md:pt-24 md:items-start
      "
      >
        <div className="flex w-full h-full md:h-auto gap-1 md:gap-5 justify-around md:justify-center items-center md:flex-col px-4 md:px-0 md:py-10">
          {Navigation.map((item) => (
            <ItemNav key={item.id} item={item} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
