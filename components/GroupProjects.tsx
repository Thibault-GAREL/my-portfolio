import { GROUP_PROJECTS_COLOR } from '@/data/categories'
import { T, type Text } from '@/lib/i18n'

type TeamMember = { name: string; link: string }
type RepoLink = { label: Text; link: string }

type GroupProject = {
  title: Text
  titleLink: string
  award?: Text
  description: Text
  period: Text
  logo: string
  logoAlt: string
  team: TeamMember[]
  repos: RepoLink[]
}

const GROUP_PROJECTS: GroupProject[] = [
  {
    title: { en: 'Hackathon with the CND', fr: 'Hackathon avec le CND' },
    titleLink:
      'https://www.linkedin.com/feed/update/urn:li:activity:7397600929350336512/',
    award: { en: '🏆 1st place, hackathon winner', fr: '🏆 1re place, vainqueurs du hackathon' },
    description: {
      en: 'AI detecting cyberattacks against the French army. Ranked 3rd out of 11 engineering schools in phase 1, then 1st at the final',
      fr: "IA qui détecte les cyberattaques contre l'armée française. 3e sur 11 écoles d'ingénieurs en phase 1, puis 1re en finale"
    },
    period: { en: '📅 November 18-20, 2025 • 4th year', fr: '📅 18-20 novembre 2025 • 4e année' },
    logo: 'https://raw.githubusercontent.com/Thibault-GAREL/Thibault-GAREL/main/Logo_Group_Projects_compressed/group_hackathon_cnd_sq.png',
    logoAlt: 'CND Logo',
    team: [
      { name: 'Thibault GAREL', link: 'https://github.com/Thibault-GAREL' },
      { name: 'Alfred de Vulpian', link: 'https://github.com/Alfred0404' },
      { name: 'Axel Bröns', link: 'https://github.com/axelbrons' },
      { name: 'Robin Quériaux', link: 'https://github.com/Rqbln' },
      { name: 'Ziyad Amzil', link: 'https://github.com/ziyadamz2' }
    ],
    repos: [
      {
        label: '🐱 Phase 1 - Frontend',
        link: 'https://github.com/Rqbln/dirisi25-hackathon-frontend'
      },
      {
        label: '🐱 Phase 1 - Backend',
        link: 'https://github.com/Rqbln/dirisi25-hackathon-backend'
      },
      {
        label: '🐱 Phase 2 - Cyberattack AI',
        link: 'https://github.com/Thibault-GAREL/ILab-Hackaton_CND-Phase2-Cyberattack_AI_detection'
      }
    ]
  },
  {
    title: 'PPE - Smart Contract AI Analysis',
    titleLink: 'https://www.ece.fr/la-pedagogie-par-projets/',
    description: {
      en: 'LLM benchmarking & LoRA fine-tuning for Solidity smart contract vulnerability analysis',
      fr: 'Benchmark de LLM et fine-tuning LoRA pour analyser les vulnérabilités des smart contracts Solidity'
    },
    period: { en: '📅 2024 - 2025 • 3rd - 4th year', fr: '📅 2024 - 2025 • 3e - 4e année' },
    logo: 'https://raw.githubusercontent.com/Thibault-GAREL/Thibault-GAREL/main/Logo_Group_Projects_compressed/group_ppe_smart_contract_sq.png',
    logoAlt: 'PPE Logo',
    team: [
      { name: 'Thibault GAREL', link: 'https://github.com/Thibault-GAREL' },
      { name: 'Axel Bröns', link: 'https://github.com/axelbrons' },
      { name: 'Valentin Kocijancic', link: 'https://github.com/valentinkocijancic' },
      { name: 'Hugo Rivière', link: 'https://github.com/hugoriviere' },
      { name: 'Antoine Goudedranche', link: 'https://github.com/Antoine31G' },
      {
        name: 'Omar El Alami',
        link: 'https://github.com/omarelalamielfellousse'
      }
    ],
    repos: [
      {
        label: '🐱 LLM Benchmark',
        link: 'https://github.com/Thibault-GAREL/PPE_LLM_test_Smart_contract'
      },
      {
        label: '🐱 LoRA Fine-tune',
        link: 'https://github.com/Thibault-GAREL/PPE_LoRa_Smart_contract'
      },
      {
        label: '🐱 CodeBERT Graphs (Axel)',
        link: 'https://github.com/axelbrons/graphs-ppe'
      }
    ]
  },
  {
    title: 'Resilient AI Challenge',
    titleLink: 'https://www.sustainableaicoalition.org/resilient-ai-challenge/',
    description: {
      en: 'Compressing Google Gemma 4 to make it lighter and more resilient, for France, India and UNESCO',
      fr: "Compression de Gemma 4 de Google pour le rendre plus léger et plus résilient, pour la France, l'Inde et l'UNESCO"
    },
    period: { en: '📅 2025 • 4th year', fr: '📅 2025 • 4e année' },
    logo: 'https://raw.githubusercontent.com/Thibault-GAREL/Thibault-GAREL/main/Logo_Group_Projects_compressed/group_resilient_sq.png',
    logoAlt: 'Resilient AI Logo',
    team: [
      { name: 'Thibault GAREL', link: 'https://github.com/Thibault-GAREL' },
      { name: 'Axel Bröns', link: 'https://github.com/axelbrons' },
      { name: 'Mathis Lacombe', link: 'https://www.linkedin.com/in/mathis-lacombe34/' },
      {
        name: 'Jarfino Houngbadji',
        link: 'https://www.linkedin.com/in/jarfino-houngbadji/'
      },
      {
        name: 'Achta Sow Demba',
        link: 'https://www.linkedin.com/in/demba-sow-achta/'
      },
      {
        name: 'Djebril Laouedj',
        link: 'https://www.linkedin.com/in/djebril-laouedj-9684b4219/'
      },
      {
        name: 'Bikram Bhuyan',
        link: 'https://www.linkedin.com/in/bikram-pratim-bhuyan-01887589/'
      }
    ],
    repos: [
      {
        label: { en: '🐱 Test Repo', fr: '🐱 Dépôt de test' },
        link: 'https://github.com/Thibault-GAREL/ILab_Hackathon-Resiliant_AI-test'
      },
      {
        label: '🐱 Dataset & Benchmark',
        link: 'https://github.com/Thibault-GAREL/ILab_Hackathon-Resiliant_AI-Dataset_unifi-Benchmark'
      }
    ]
  }
]

function GroupProjectCard({ project }: { project: GroupProject }) {
  return (
    <div className="group-project-card bg-streamlit-secondary dark:bg-[#2d333b] rounded-xl p-6 mb-6 border border-streamlit-border dark:border-[#444c56]">
      {/* min-h = the tallest card's content (7 team rows), so the three cards
          share one inner height and the three logos can share one size */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-6 lg:min-h-[208px]">
        {/* Logo on the left, desktop only. Square, full inner height, and
            larger than the 200x138 box of a personal project card. */}
        <img
          src={project.logo}
          alt={project.logoAlt}
          className="hidden lg:block w-[208px] h-[208px] object-contain"
        />

        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2">
            <a
              href={project.titleLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              <T text={project.title} />
            </a>
            {project.award && (
              <span className="text-base text-green-600 ml-3">
                <T text={project.award} />
              </span>
            )}
          </h3>

          <p className="text-base mb-2 dark:text-[#adbac7]">
            <T text={project.description} />
          </p>
          <p className="text-sm text-gray-600 dark:text-[#768390] mb-4">
            <T text={project.period} />
          </p>

          <div>
            <p className="font-semibold mb-2 dark:text-[#cdd9e5]">
              <T text={{ en: 'Team:', fr: 'Équipe\u00a0:' }} />
            </p>
            <div className="flex flex-wrap gap-2">
              {project.team.map((member) => (
                <a
                  key={member.name}
                  href={member.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white dark:bg-[#2d333b] px-3 py-1 rounded-md text-blue-600 dark:text-[#539bf5] hover:bg-blue-50 dark:hover:bg-[#316dca20] transition-colors"
                >
                  {member.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Repository links */}
        <div className="flex flex-col gap-3 justify-center">
          {project.repos.map((repo) => (
            <a
              key={repo.link}
              href={repo.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white dark:bg-[#2d333b] px-3 lg:px-4 py-2 lg:py-3 rounded-lg border border-streamlit-border dark:border-[#444c56] text-blue-600 dark:text-[#539bf5] hover:bg-blue-50 dark:hover:bg-[#316dca20] transition-colors text-center text-sm lg:text-base"
            >
              <T text={repo.label} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Group Projects, closed by default like Learning notes: the hackathon already
 * sits in Selected Work, so the details stay one click away. Same native
 * details pattern, the arrow and the hint follow `group-open`, no state needed.
 */
export default function GroupProjects() {
  return (
    <section id="group-projects" className="mb-12 scroll-mt-20">
      <details className="group">
        <summary className="cursor-pointer list-none pb-2 group-open:mb-6 border-b-2 border-streamlit-border dark:border-[#444c56] hover:opacity-80 transition-opacity">
          <h2
            className="text-2xl font-bold flex items-center gap-3"
            style={{ color: GROUP_PROJECTS_COLOR }}
          >
            <span className="inline-block transition-transform duration-200 group-open:rotate-90 text-lg">
              ▶
            </span>
            <span>
              👥 <T text={{ en: 'Group Projects', fr: 'Projets de groupe' }} />
            </span>
            {/* Hint hidden on phones, where it would push the title onto two lines */}
            <span className="hidden sm:inline text-base font-normal text-gray-500 dark:text-[#768390] ml-auto">
              <span className="group-open:hidden">
                <T text={{ en: 'Click to expand', fr: 'Cliquer pour déplier' }} />
              </span>
              <span className="hidden group-open:inline">
                <T text={{ en: 'Click to collapse', fr: 'Cliquer pour replier' }} />
              </span>
            </span>
          </h2>
        </summary>

        {GROUP_PROJECTS.map((project) => (
          <GroupProjectCard key={project.titleLink} project={project} />
        ))}
      </details>
    </section>
  )
}
