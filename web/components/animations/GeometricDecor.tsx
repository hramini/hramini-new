'use client'

import { motion } from 'framer-motion'

interface GeometricDecorProps {
  variant?: 'grid' | 'dots' | 'lines' | 'corner'
  className?: string
  animate?: boolean
}

export default function GeometricDecor({
  variant = 'grid',
  className = '',
  animate = true,
}: GeometricDecorProps) {
  if (variant === 'dots') {
    return (
      <div className={`absolute pointer-events-none ${className}`}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          {[...Array(25)].map((_, i) => (
            <motion.circle
              key={i}
              cx={(i % 5) * 25 + 12.5}
              cy={Math.floor(i / 5) * 25 + 12.5}
              r="2"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0 }}
              animate={animate ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.02, duration: 0.3 }}
            />
          ))}
        </svg>
      </div>
    )
  }

  if (variant === 'lines') {
    return (
      <div className={`absolute pointer-events-none ${className}`}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          {[...Array(6)].map((_, i) => (
            <motion.line
              key={i}
              x1="0"
              y1={i * 24}
              x2="120"
              y2={i * 24}
              stroke="currentColor"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={animate ? { pathLength: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            />
          ))}
        </svg>
      </div>
    )
  }

  if (variant === 'corner') {
    return (
      <div className={`absolute pointer-events-none ${className}`}>
        <motion.svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <motion.path
            d="M0 80 L0 0 L80 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={animate ? { pathLength: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
          <motion.rect
            x="0"
            y="0"
            width="8"
            height="8"
            fill="currentColor"
            initial={{ scale: 0 }}
            animate={animate ? { scale: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.3 }}
          />
        </motion.svg>
      </div>
    )
  }

  // Default: grid
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <svg width="160" height="160" viewBox="0 0 160 160">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
          </pattern>
        </defs>
        <motion.rect
          width="160"
          height="160"
          fill="url(#grid)"
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        />
      </svg>
    </div>
  )
}

export function FloatingShape({
  type = 'square',
  size = 40,
  className = '',
}: {
  type?: 'square' | 'circle' | 'triangle' | 'cross'
  size?: number
  className?: string
}) {
  const shapes = {
    square: (
      <motion.rect
        width={size}
        height={size}
        fill="currentColor"
        animate={{
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    ),
    circle: (
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    ),
    triangle: (
      <motion.polygon
        points={`${size / 2},0 ${size},${size} 0,${size}`}
        fill="currentColor"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    ),
    cross: (
      <motion.g
        animate={{ rotate: [0, 180] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      >
        <rect x={size / 2 - 2} y={0} width={4} height={size} fill="currentColor" />
        <rect x={0} y={size / 2 - 2} width={size} height={4} fill="currentColor" />
      </motion.g>
    ),
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`absolute pointer-events-none ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {shapes[type]}
    </motion.svg>
  )
}
