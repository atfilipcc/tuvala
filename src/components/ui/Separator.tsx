'use client'

import { motion } from 'framer-motion'

interface SeparatorProps {
  className?: string
}

export function Separator({ className = '' }: SeparatorProps) {
  return (
    <div className={`py-6 ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-center gap-4"
      >
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent/40" />
        <div className="w-2 h-2 rounded-full bg-accent/60" />
        <div className="h-px w-24 bg-accent/40" />
        <div className="w-2 h-2 rounded-full bg-accent/60" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent/40" />
      </motion.div>
    </div>
  )
}

