import type { ReactNode } from 'react'

import { T, type Localized } from '@/lib/i18n'

/**
 * One part of All Projects (Personal Projects, Learning notes, Group Projects):
 * a native details, left-aligned, its title at the size of a category title.
 * The arrow and the expand/collapse hint follow the open state through a
 * named group (`group/sub`), so a details nested inside, such as the Gantt
 * toggle, keeps its own arrow. No state needed.
 */
export default function Subsection({
  id,
  emoji,
  title,
  open = false,
  children
}: {
  id: string
  emoji: string
  title: Localized
  open?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <details className="group/sub" open={open}>
        <summary className="cursor-pointer list-none pb-2 group-open/sub:mb-6 border-b-2 border-streamlit-border dark:border-[#444c56] hover:opacity-80 transition-opacity">
          <h3 className="text-xl font-bold text-streamlit-text dark:text-[#cdd9e5] flex items-center gap-3">
            <span className="inline-block transition-transform duration-200 group-open/sub:rotate-90 text-lg">
              ▶
            </span>
            <span>
              {emoji} <T text={title} />
            </span>
            {/* Hint hidden on phones, where it would push the title onto two lines */}
            <span className="hidden sm:inline text-base font-normal text-gray-500 dark:text-[#768390] ml-auto">
              <span className="group-open/sub:hidden">
                <T text={{ en: 'Click to expand', fr: 'Cliquer pour déplier' }} />
              </span>
              <span className="hidden group-open/sub:inline">
                <T text={{ en: 'Click to collapse', fr: 'Cliquer pour replier' }} />
              </span>
            </span>
          </h3>
        </summary>

        {children}
      </details>
    </section>
  )
}
