'use client'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface PageTransitionProperties {
  children: ReactNode
}

export const PageTransition = ({ children }: PageTransitionProperties) => {
  return (
    <motion.main
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="relative pl-20 mx-10 max-sm:mx-5 max-md:pl-0"
    >
      {children}
    </motion.main>
  )
}
