'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface PortfolioCardProps {
  title: string
  slug: string
  excerpt?: string
  category?: string
  imageUrl?: string
  technologies?: string[]
}

export default function PortfolioCard({
  title,
  slug,
  excerpt,
  category,
  imageUrl,
  technologies,
}: PortfolioCardProps) {
  return (
    <Link href={`/portfolio/${slug}`} className="group block">
      <motion.article
        className="relative border-2 border-black bg-white overflow-hidden"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        {/* Image Container */}
        <div className="relative aspect-video bg-gray-100 overflow-hidden">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <motion.div
                className="text-6xl font-black text-gray-200"
                whileHover={{ scale: 1.1 }}
              >
                {title.charAt(0)}
              </motion.div>
            </div>
          )}

          {/* Overlay on hover */}
          <motion.div
            className="absolute inset-0 bg-black/80 flex items-center justify-center"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.span
              className="text-white font-bold uppercase tracking-wider flex items-center gap-2"
              initial={{ y: 10, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              View Project
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          {category && (
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              {category}
            </span>
          )}
          <h3 className="mt-1 text-xl font-black group-hover:underline decoration-2">{title}</h3>
          {excerpt && <p className="mt-2 text-sm text-gray-600 line-clamp-2">{excerpt}</p>}

          {technologies && technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="border border-black px-2 py-0.5 text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > 4 && (
                <span className="border border-gray-300 px-2 py-0.5 text-xs text-gray-500">
                  +{technologies.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Corner decoration */}
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-black border-l-[40px] border-l-transparent transition-all duration-300 group-hover:border-t-[50px] group-hover:border-l-[50px]" />
      </motion.article>
    </Link>
  )
}
