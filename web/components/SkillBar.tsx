'use client'

import { motion } from 'framer-motion'

interface SkillBarProps {
  name: string
  percentage: number
}

export default function SkillBar({ name, percentage }: SkillBarProps) {
  return (
    <div className="group">
      <div className="mb-2 flex justify-between">
        <span className="text-sm font-bold">{name}</span>
        <motion.span
          className="text-sm font-medium text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {percentage}%
        </motion.span>
      </div>
      <div className="relative h-3 w-full overflow-hidden bg-gray-100 border border-gray-200">
        <motion.div
          className="absolute inset-y-0 left-0 bg-black"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
        />
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ x: '-100%' }}
          whileInView={{ x: '200%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{ width: '50%' }}
        />
      </div>
    </div>
  )
}
