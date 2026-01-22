'use client'
import { motion } from 'framer-motion'
import { Loader2, LucideProps } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { ComponentType, lazy, LazyExoticComponent, Suspense } from 'react'

import { ItemNavType } from '@/types/layout/navbar.types'

const iconComponents: Record<string, LazyExoticComponent<ComponentType<LucideProps>>> = {
  HomeIcon: lazy(() => import('lucide-react').then((module_) => ({ default: module_.Home }))),
  Search: lazy(() => import('lucide-react').then((module_) => ({ default: module_.Search }))),
  Film: lazy(() => import('lucide-react').then((module_) => ({ default: module_.Film }))),
  SquarePlus: lazy(() => import('lucide-react').then((module_) => ({ default: module_.SquarePlus }))),
  MessageCircle: lazy(() => import('lucide-react').then((module_) => ({ default: module_.MessageCircle }))),
  CircleUser: lazy(() => import('lucide-react').then((module_) => ({ default: module_.CircleUser }))),
}

export const ItemNav = ({ item }: { item: ItemNavType }) => {
  const pathname = usePathname()
  const IconComponent = iconComponents[item.icon] || iconComponents.HomeIcon
  const router = useRouter()
  const isActive = pathname === item.href

  return (
    <button
      aria-label={item.name}
      className="relative flex flex-col items-center justify-center h-12 text-gray-800 dark:text-gray-300"
      onClick={() => router.push(item.href)}
    >
      <Suspense fallback={<Loader2 size={27} className="animate-spin" />}>
        <motion.div
          animate={{
            strokeWidth: isActive ? 2.2 : 1.3,
          }}
          transition={{
            duration: 0.3,
            ease: 'easeInOut',
          }}
        >
          <IconComponent size={27} strokeWidth={isActive ? 2.2 : 1.3} />
        </motion.div>
      </Suspense>

      {isActive && (
        <motion.span
          layoutId="activeIndicator"
          className="absolute w-1.5 h-1.5 bg-purple-600 bottom-0 rounded-full"
          transition={{
            type: 'spring',
            stiffness: 380,
            damping: 30,
          }}
        />
      )}
    </button>
  )
}
