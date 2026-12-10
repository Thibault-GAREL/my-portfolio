import type { CSSProperties } from 'react'

import { academicYearFor, yearLabel } from '@/data/academic-years'
import { categoryBadge, categoryBadgeStyle } from '@/data/categories'
import type { Project, ProjectVariant } from '@/data/projects'
import { formatDateRange } from '@/lib/format'
import { T, type Localized, type Text } from '@/lib/i18n'

export type CardProps = {
  name: string
  description: Text
  link: string
  image?: string
  /** Alternate artwork swapped in by the dark theme. */
  imageDark?: string
  badge: Localized
  badgeStyle: CSSProperties
  date: Text
  year: Text
  /** An anchor of this page rather than another site: same tab. */
  internal?: boolean
}

/**
 * The card itself, shared by All Projects and Selected Work. The hover and
 * dark-mode shadows live in globals.css under .project-card, so the card needs
 * no state and no MutationObserver.
 */
export function Card({
  name,
  description,
  link,
  image,
  imageDark,
  badge,
  badgeStyle,
  date,
  year,
  internal
}: CardProps) {
  return (
    <a
      href={link}
      target={internal ? undefined : '_blank'}
      rel={internal ? undefined : 'noopener noreferrer'}
      className="project-card bg-streamlit-secondary dark:bg-[#2d333b] rounded-xl p-3 border border-streamlit-border dark:border-[#444c56] group flex flex-col lg:flex-row gap-3 w-full md:w-[calc(50%-0.5rem)]"
    >
      {/* Same logos as the profile README, 221x152 with their rounded corners and
          their coloured shadow already baked in. The box keeps that ratio, the
          image is contained rather than cropped, and carries no shadow of its own.
          On a phone and a tablet the card stacks, so the logo sits on top across
          the full width. It only goes back to the left of the text from lg,
          where the card is wide enough for a 200 px logo plus readable text. */}
      {image && (
        <div className="flex-shrink-0 w-full h-[160px] lg:w-[200px] lg:h-auto lg:self-stretch lg:min-h-[138px]">
          <img
            src={image}
            alt={name}
            className={`w-full h-full object-contain ${imageDark ? 'dark:hidden' : ''}`}
          />
          {imageDark && (
            <img
              src={imageDark}
              alt={name}
              className="w-full h-full object-contain hidden dark:block"
            />
          )}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col items-center md:flex-row md:items-start md:justify-between gap-1 md:gap-2 mb-1">
          {/* Category badge: above the title on mobile, to its right on desktop */}
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold md:flex-shrink-0 md:order-2"
            style={badgeStyle}
          >
            <T text={badge} />
          </span>
          <h4 className="text-[15px] font-semibold text-streamlit-text dark:text-[#cdd9e5] group-hover:text-blue-600 dark:group-hover:text-[#539bf5] text-center md:text-left md:flex-1 md:order-1">
            {name}
          </h4>
        </div>

        <p className="text-gray-600 dark:text-[#768390] text-sm mb-2">
          <T text={description} />
        </p>

        <div className="flex gap-3 text-xs text-gray-500 dark:text-[#768390]">
          <span>
            📅 <T text={date} />
          </span>
          <span>
            🎓 <T text={year} />
          </span>
        </div>
      </div>
    </a>
  )
}

/**
 * One project card. `variant` overrides the name, link and artwork for the
 * OPENER cards.
 */
export default function ProjectCard({
  project,
  variant
}: {
  project: Project
  variant?: ProjectVariant
}) {
  return (
    <Card
      name={variant?.name ?? project.name}
      description={variant?.description ?? project.description}
      link={variant?.link ?? project.link}
      image={variant?.image ?? project.image}
      imageDark={variant ? undefined : project.imageDark}
      badge={categoryBadge(project.category)}
      badgeStyle={categoryBadgeStyle(project.category)}
      date={formatDateRange(project.start, project.end)}
      year={yearLabel(academicYearFor(project.start, project.end))}
    />
  )
}
