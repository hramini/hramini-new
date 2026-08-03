'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface BlogCardProps {
  title: string
  slug: string
  excerpt?: string
  publishedAt?: string
  imageUrl?: string
  readingTime?: number
  categories?: string[]
}

export default function BlogCard({
  title,
  slug,
  excerpt,
  publishedAt,
  imageUrl,
  readingTime,
  categories,
}: BlogCardProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <Link href={`/blog/${slug}`} className="group block">
      <motion.article
        className="relative h-full border-2 border-black bg-white overflow-hidden"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        {imageUrl && (
          <div className="relative aspect-video bg-gray-100 overflow-hidden">
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}

        <div className="p-6">
          {/* Meta */}
          <div className="flex items-center gap-3 text-xs font-medium text-gray-400">
            {publishedAt && (
              <time className="uppercase tracking-wider">{formatDate(publishedAt)}</time>
            )}
            {readingTime && (
              <>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span>{readingTime} min read</span>
              </>
            )}
          </div>

          {/* Title */}
          <h3 className="mt-3 text-xl font-black leading-tight group-hover:underline decoration-2">
            {title}
          </h3>

          {/* Excerpt */}
          {excerpt && (
            <p className="mt-3 text-sm text-gray-600 line-clamp-2">{excerpt}</p>
          )}

          {/* Categories */}
          {categories && categories.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="bg-black px-3 py-1 text-xs font-bold text-white"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}

          {/* Read More Arrow */}
          <motion.div
            className="mt-4 flex items-center gap-2 text-sm font-bold"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
          >
            Read More
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </motion.svg>
          </motion.div>
        </div>
      </motion.article>
    </Link>
  )
}
