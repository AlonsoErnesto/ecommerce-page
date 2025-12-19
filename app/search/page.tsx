'use client'

import { motion } from 'framer-motion'

export default function TestMotionPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-2xl font-bold">Framer Motion Verify</h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="h-32 w-32 rounded-lg bg-blue-500 shadow-lg"
      />

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="rounded bg-gray-800 px-4 py-2 text-white"
      >
        Hover & Click Me
      </motion.button>
    </div>
  )
}
