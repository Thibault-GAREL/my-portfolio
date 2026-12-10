import { badgeStyle } from '@/data/categories'
import { HIGHLIGHTS } from '@/data/highlights'
import { T } from '@/lib/i18n'
import { Card } from './ProjectCard'

/**
 * Selected Work, the few entries shown before every other project. Same cards
 * as All Projects. The Reinforcement Learning one is an anchor that unfolds
 * All Projects on its RL block (handled by ProjectsSection).
 */
export default function Highlights() {
  return (
    <section id="selected-work" className="mb-12 scroll-mt-20">
      <h2 className="text-2xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-6 pb-2 border-b-2 border-streamlit-border dark:border-[#444c56]">
        ⭐ <T text={{ en: 'Selected Work', fr: 'Travaux phares' }} />
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">
        {HIGHLIGHTS.map((highlight) => (
          <Card
            key={highlight.id}
            name={highlight.name}
            description={highlight.description}
            link={highlight.link}
            image={highlight.image}
            badge={highlight.badge}
            badgeStyle={badgeStyle(highlight.hex)}
            date={highlight.date}
            year={highlight.year}
            internal={highlight.internal}
          />
        ))}
      </div>
    </section>
  )
}
