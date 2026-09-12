import { Fragment } from 'react'
import { PortableText, type PortableTextBlock } from '@portabletext/react'
import { formatDateRange } from '@/lib/date'
import { EMPLOYMENT_TYPE_LABELS, LOCATION_TYPE_LABELS, labelOf } from '@/lib/labels'
import type { Experience, ExperienceStint } from '@/types'

/** Overall range across every stint: earliest start, latest end, current if any stint is. */
function companyRange(stints: ExperienceStint[]) {
  const starts = stints.map((s) => s.startDate).filter(Boolean).sort()
  const ends = stints.map((s) => s.endDate).filter(Boolean).sort() as string[]
  return {
    startDate: starts[0],
    endDate: ends[ends.length - 1],
    isCurrent: stints.some((s) => s.isCurrent),
  }
}

function MetaRow({ parts }: { parts: (string | null | undefined)[] }) {
  const items = parts.filter(Boolean) as string[]
  if (!items.length) return null

  return (
    <div className="flex flex-wrap items-center gap-x-2 text-sm text-gray-600">
      {items.map((part, i) => (
        <Fragment key={`${i}-${part}`}>
          {i > 0 && <span className="text-gray-400">|</span>}
          <span className={i === 0 ? 'font-medium' : undefined}>{part}</span>
        </Fragment>
      ))}
    </div>
  )
}

function Tags({ tags }: { tags?: string[] }) {
  if (!tags || tags.length === 0) return null

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="border border-black px-2 py-0.5 text-xs font-medium">
          {tag}
        </span>
      ))}
    </div>
  )
}

function Description({ blocks }: { blocks?: unknown[] }) {
  if (!blocks || blocks.length === 0) return null

  return (
    <div className="mt-2 space-y-1 text-sm text-gray-600 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">
      <PortableText value={blocks as PortableTextBlock[]} />
    </div>
  )
}

function stintMeta(stint: ExperienceStint) {
  return [
    stint.location,
    labelOf(EMPLOYMENT_TYPE_LABELS, stint.employmentType),
    labelOf(LOCATION_TYPE_LABELS, stint.locationType),
  ]
}

export default function ExperienceTimelineItem({
  company,
  companyUrl,
  stints,
}: Pick<Experience, 'company' | 'companyUrl' | 'stints'>) {
  if (!stints || stints.length === 0) return null

  const single = stints.length === 1
  const range = companyRange(stints)

  const companyLabel = companyUrl ? (
    <a
      href={companyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-2 underline-offset-4 hover:bg-black hover:text-white"
    >
      {company}
    </a>
  ) : (
    company
  )

  return (
    <div className="relative border-l-2 border-black pl-6 pb-8 last:pb-4">
      <div className="absolute -left-[9px] top-1.5 h-4 w-4 border-2 border-black bg-white" />

      {single ? (
        // Same shape as TimelineItem: the role is the heading, the company is metadata.
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-bold">{stints[0].title}</h3>
            <span className="text-sm text-gray-500">
              {formatDateRange(stints[0].startDate, stints[0].endDate, stints[0].isCurrent)}
            </span>
          </div>
          <MetaRow parts={[company, ...stintMeta(stints[0])]} />
          <Description blocks={stints[0].description} />
          <Tags tags={stints[0].technologies} />
        </div>
      ) : (
        // Several stints: the company is the heading, roles nest beneath on a lighter rail.
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-bold">{companyLabel}</h3>
            {range.startDate && (
              <span className="text-sm text-gray-500">
                {formatDateRange(range.startDate, range.endDate, range.isCurrent)}
              </span>
            )}
            <span className="border border-black px-2 py-0.5 text-xs font-medium">
              {stints.length} roles
            </span>
          </div>

          <ol className="mt-3 flex flex-col gap-5 border-l border-gray-300 pl-4">
            {stints.map((stint) => (
              <li key={stint._key} className="relative">
                <span className="absolute -left-[19px] top-2 h-2 w-2 bg-black" />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="font-bold">{stint.title}</h4>
                  <span className="text-sm text-gray-500">
                    {formatDateRange(stint.startDate, stint.endDate, stint.isCurrent)}
                  </span>
                </div>
                <MetaRow parts={stintMeta(stint)} />
                <Description blocks={stint.description} />
                <Tags tags={stint.technologies} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
