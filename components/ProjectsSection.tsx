'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

import { T } from '@/lib/i18n'
import Subsection from './Subsection'

/**
 * Links to an anchor with this prefix unfold the list before scrolling: the
 * category boxes (categoryAnchor) and the list itself (#projects-all, the
 * target of the teaser in the profile README).
 */
const UNFOLD_PREFIX = '#projects-'

/** Blur layers of the fold, each one stronger and lower (rules in globals.css). */
const BLUR_LAYERS = 7

/**
 * All Projects, with the sort toggle. Both views are rendered on the server
 * and handed over as props, so this client component only carries the toggle
 * and the fold: the Gantt chart and the project data stay out of the JS bundle.
 *
 * The list starts folded under a blur that grows towards the bottom, like a
 * paywalled article, so Selected Work is what a visitor reads first. Every card
 * stays in the HTML, folded or not, so the page is still indexed in full.
 */
export default function ProjectsSection({
  byCategory,
  byDate,
  extra,
  count
}: {
  byCategory: ReactNode
  byDate: ReactNode
  /** Learning notes and Group Projects, under the project views and the fold. */
  extra: ReactNode
  count: number
}) {
  const [sortBy, setSortBy] = useState<'category' | 'date'>('category')
  const [open, setOpen] = useState(false)
  // Where to scroll once unfolded. The tick makes a second click on the same
  // link scroll again, even when nothing else changed.
  const [target, setTarget] = useState<{ id: string; tick: number } | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const unfold = (hash: string) => {
      if (!hash.startsWith(UNFOLD_PREFIX)) return false
      setSortBy('category')
      setOpen(true)
      setTarget((previous) => ({ id: hash.slice(1), tick: (previous?.tick ?? 0) + 1 }))
      return true
    }

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      const hash = link?.getAttribute('href')
      if (!hash || !unfold(hash)) return
      event.preventDefault()
      history.pushState(null, '', hash)
    }

    // Arriving from the README teaser or a shared link
    unfold(window.location.hash)
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!target) return
    const element = document.getElementById(target.id)
    // A part closed by hand (Personal Projects) would hide the target
    for (let node = element?.parentElement; node; node = node.parentElement) {
      if (node instanceof HTMLDetailsElement) node.open = true
    }
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [target])

  const fold = () => {
    setOpen(false)
    sectionRef.current?.scrollIntoView({ block: 'start' })
  }

  const buttonClass = (active: boolean) =>
    `px-4 py-2 rounded-md transition-colors ${
      active
        ? 'bg-white dark:bg-[#2d333b] text-streamlit-text dark:text-[#cdd9e5] font-semibold shadow-sm'
        : 'text-gray-600 dark:text-[#768390] hover:text-streamlit-text dark:hover:text-[#adbac7]'
    }`

  const foldButtonClass =
    'relative z-10 px-5 py-2 rounded-full border border-streamlit-border dark:border-[#444c56] bg-white dark:bg-[#2d333b] text-streamlit-text dark:text-[#cdd9e5] font-semibold shadow-md hover:bg-streamlit-secondary dark:hover:bg-[#373e47] transition-colors'

  return (
    <section ref={sectionRef} id="projects" className="mb-12 scroll-mt-20">
      <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-streamlit-border dark:border-[#444c56]">
        <h2 className="text-2xl font-bold text-streamlit-text dark:text-[#cdd9e5]">
          🗂️ <T text={{ en: 'All Projects', fr: 'Tous les projets' }} />
        </h2>

        <div className="flex gap-2 bg-streamlit-secondary dark:bg-[#22272e] rounded-lg p-1 border border-streamlit-border dark:border-[#444c56]">
          <button
            onClick={() => setSortBy('category')}
            className={buttonClass(sortBy === 'category')}
          >
            <T text={{ en: 'By Category', fr: 'Par catégorie' }} />
          </button>
          <button
            onClick={() => setSortBy('date')}
            className={buttonClass(sortBy === 'date')}
          >
            <T text={{ en: 'By Date', fr: 'Par date' }} />
          </button>
        </div>
      </div>

      {/* pt-4 keeps some air between the header and the first part */}
      {/* While folded, a click on a part's title unfolds the list instead of
          closing that part: the visitor wants to see more, not less */}
      <div
        id="projects-all"
        className={`pt-4 scroll-mt-24 ${open ? '' : 'projects-fold'}`}
        onClickCapture={(event) => {
          if (open || !(event.target instanceof Element) || !event.target.closest('summary')) return
          event.preventDefault()
          setOpen(true)
        }}
      >
        {/* Three parts, left-aligned, the way the README has them: Personal
            Projects (open), then Learning notes and Group Projects (closed) */}
        <Subsection
          id="projects-personal"
          emoji="💻"
          title={{ en: 'Personal Projects', fr: 'Projets personnels' }}
          open
        >
          {sortBy === 'category' ? byCategory : byDate}
        </Subsection>
        {extra}

        {!open && (
          <>
            <div className="projects-fold-blur" aria-hidden="true">
              {Array.from({ length: BLUR_LAYERS }, (_, i) => (
                <div key={i} />
              ))}
              <div className="projects-fold-fade" />
            </div>
            {/* A click on the blurred part unfolds the list, like the button.
                The cards under it are not links any more: nobody means to open
                a project they cannot read. The button stays the keyboard way in. */}
            <div
              className="projects-fold-catcher"
              aria-hidden="true"
              onClick={() => setOpen(true)}
            />
          </>
        )}
      </div>

      <div className={`flex justify-center ${open ? 'mt-2' : '-mt-12'}`}>
        {open ? (
          <button onClick={fold} className={foldButtonClass}>
            <T text={{ en: 'Show less ▴', fr: 'Replier ▴' }} />
          </button>
        ) : (
          <button onClick={() => setOpen(true)} className={foldButtonClass}>
            <T
              text={{
                en: `Show all ${count} projects ▾`,
                fr: `Voir les ${count} projets ▾`
              }}
            />
          </button>
        )}
      </div>
    </section>
  )
}
