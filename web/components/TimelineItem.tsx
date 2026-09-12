import { Fragment } from 'react'
import { formatDateRange } from '@/lib/date'

interface TimelineItemProps {
  title: string
  subtitle: string
  location?: string
  startDate: string
  endDate?: string
  isCurrent?: boolean
  description?: string
  tags?: string[]
  /** Extra facts appended to the subtitle row, e.g. ['Full-time', 'Remote']. Falsy entries are dropped. */
  meta?: (string | null | undefined)[]
}

export default function TimelineItem({
  title,
  subtitle,
  location,
  startDate,
  endDate,
  isCurrent,
  description,
  tags,
  meta,
}: TimelineItemProps) {
  const metaParts = [subtitle, location, ...(meta ?? [])].filter(Boolean) as string[]

  return (
    <div className="relative border-l-2 border-black pl-6 pb-8 last:pb-4">
      <div className="absolute -left-[9px] top-1.5 h-4 w-4 border-2 border-black bg-white" />

      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-lg font-bold">{title}</h3>
          <span className="text-sm text-gray-500">
            {formatDateRange(startDate, endDate, isCurrent)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 text-sm text-gray-600">
          {metaParts.map((part, i) => (
            <Fragment key={`${i}-${part}`}>
              {i > 0 && <span className="text-gray-400">|</span>}
              <span className={i === 0 ? 'font-medium' : undefined}>{part}</span>
            </Fragment>
          ))}
        </div>

        {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}

        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="border border-black px-2 py-0.5 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
