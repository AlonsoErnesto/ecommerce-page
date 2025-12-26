'use client'

import { motion } from 'framer-motion'

export default function SectionAnimated() {
  return (
    <section>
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
    </section>
  )
}
