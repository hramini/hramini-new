'use client'

import { motion } from 'framer-motion'

interface MarqueeProps {
  items: string[]
  speed?: number
  className?: string
  separator?: string
}

export default function Marquee({
  items,
  speed = 20,
  className = '',
  separator = '—',
}: MarqueeProps) {
  const duplicatedItems = [...items, ...items, ...items, ...items]

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: speed,
            ease: 'linear',
          },
        }}
      >
        {duplicatedItems.map((item, index) => (
          <span key={index} className="inline-flex items-center">
            <span className="px-4">{item}</span>
            <span className="text-gray-300">{separator}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
