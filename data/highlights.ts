// Selected Work: the few entries shown before every other project, chosen by
// Thibault (2026-12-10) so that visitors look at his most complete work first.
// Same list, same order and same links as the Selected Work section of the
// profile README. Six at most, in his order of importance (2026-12-11): the two
// papers, Original LLM, the CND hackathon, the neural networks in C, then RL.
//
// An entry backed by a project reads its text, image and dates from
// data/projects.ts, so nothing is typed twice. Only the hackathon (a group
// project) and the Reinforcement Learning overview (a whole family of
// projects) are written here.

import { academicYearFor, yearLabel, yearSpanLabel } from './academic-years'
import {
  categoryAnchor,
  categoryBadge,
  categoryHex,
  GROUP_PROJECTS_COLOR,
  REINFORCEMENT_LEARNING
} from './categories'
import { PROFILE_ASSETS, PROJECTS, type Project } from './projects'
import { formatDateRange } from '@/lib/format'
import type { Localized } from '@/lib/i18n'

export type Highlight = {
  id: string
  name: string
  description: Localized
  link: string
  image: string
  badge: Localized
  hex: string
  date: Localized
  year: Localized
  /** An anchor of this page: opens in the same tab and unfolds All Projects. */
  internal?: boolean
}

function project(id: string): Project {
  const found = PROJECTS.find((candidate) => candidate.id === id)
  if (!found) throw new Error(`Selected Work: no project "${id}" in data/projects.ts`)
  return found
}

/**
 * A highlight built from one project, or from one of its variants (the paper
 * card of OPENER). `link` overrides the destination.
 */
function fromProject(id: string, options: { variant?: string; link?: string } = {}): Highlight {
  const source = project(id)
  const variant = options.variant
    ? source.variants?.find((candidate) => candidate.name === options.variant)
    : undefined
  if (options.variant && !variant) {
    throw new Error(`Selected Work: no variant "${options.variant}" in project "${id}"`)
  }

  return {
    id,
    name: variant?.name ?? source.name,
    description: variant?.description ?? source.description,
    link: options.link ?? variant?.link ?? source.link,
    image: variant?.image ?? source.image ?? '',
    badge: categoryBadge(source.category),
    hex: categoryHex(source.category),
    date: formatDateRange(source.start, source.end),
    year: yearLabel(academicYearFor(source.start, source.end))
  }
}

const CND = { start: '2025-11-18', end: '2025-11-20' }

/** Every Reinforcement Learning project, from the first one to the last one. */
const RL_PROJECTS = PROJECTS.filter((candidate) =>
  REINFORCEMENT_LEARNING.categories.includes(candidate.category)
)
const RL_START = RL_PROJECTS.map((candidate) => candidate.start).sort()[0]
const RL_END = RL_PROJECTS.map((candidate) => candidate.end).sort().reverse()[0]

export const HIGHLIGHTS: Highlight[] = [
  // The journal paper is not published yet, so its card leads to the code for now.
  fromProject('opener', {
    variant: 'OPENER Paper',
    link: 'https://github.com/Thibault-GAREL/LyRIDS_OPENER'
  }),
  fromProject('law-opener', { variant: 'Law-OPENER Paper' }),
  fromProject('original-llm'),
  {
    id: 'cnd-hackathon',
    name: 'Hackathon with the CND',
    description: {
      en: '🏆 1st place. AI detecting cyberattacks against the French army. Ranked 3rd out of 11 engineering schools in phase 1, then 1st at the final.',
      fr: "🏆 1re place. IA qui détecte les cyberattaques contre l'armée française. 3e sur 11 écoles d'ingénieurs en phase 1, puis 1re en finale."
    },
    link: 'https://lnkd.in/p/eQRW2rQ9',
    image: `${PROFILE_ASSETS}/Logo_Group_Projects_compressed/group_hackathon_cnd_tile.png`,
    badge: { en: '👥 Group Project', fr: '👥 Projet de groupe' },
    hex: GROUP_PROJECTS_COLOR,
    date: formatDateRange(CND.start, CND.end),
    year: yearLabel(academicYearFor(CND.start, CND.end))
  },
  fromProject('neural-network-from-scratch'),
  {
    id: 'reinforcement-learning',
    name: 'RL Algorithms Compared',
    description: {
      en: 'Many RL algorithms tested and compared, from genetic algorithms to DQL and PPO, on different tasks: Snake, self-driving, walking and 3D Unity agents.',
      fr: 'De nombreux algorithmes de RL testés et comparés, des algorithmes génétiques au DQL et au PPO, sur des tâches variées : Snake, conduite autonome, marche et agents 3D sous Unity.'
    },
    link: `#${categoryAnchor(REINFORCEMENT_LEARNING.id)}`,
    internal: true,
    image: `${PROFILE_ASSETS}/Logo_Featured_Projects_compressed/rl_snake_ppo.webp`,
    badge: {
      en: `🎮 ${REINFORCEMENT_LEARNING.title.en}`,
      fr: `🎮 ${REINFORCEMENT_LEARNING.title.fr}`
    },
    hex: REINFORCEMENT_LEARNING.hex,
    date: formatDateRange(RL_START, RL_END),
    year: yearSpanLabel(RL_START, RL_END)
  }
]
