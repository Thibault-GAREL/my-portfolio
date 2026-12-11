import AcademicTimeline from '@/components/AcademicTimeline'
import GroupProjects from '@/components/GroupProjects'
import Highlights from '@/components/Highlights'
import LanguageToggle from '@/components/LanguageToggle'
import LearningNotes from '@/components/LearningNotes'
import ProfessionalExperience from '@/components/ProfessionalExperience'
import ProjectsByCategory from '@/components/ProjectsByCategory'
import ProjectsByDate from '@/components/ProjectsByDate'
import ProjectsSection from '@/components/ProjectsSection'
import SkillCategory from '@/components/SkillCategory'
import ThemeToggle from '@/components/ThemeToggle'
import { PROJECTS } from '@/data/projects'
import { SKILL_GROUPS } from '@/data/skills'
import { english, T, type Text } from '@/lib/i18n'

const NAV_LINKS: { href: string; emoji: string; label: Text }[] = [
  { href: '#top', emoji: '🏠', label: { en: 'Home', fr: 'Accueil' } },
  { href: '#academic-background', emoji: '🎓', label: { en: 'Academic', fr: 'Parcours' } },
  // Selected Work opens the projects, All Projects follows it
  { href: '#selected-work', emoji: '✨', label: { en: 'Projects', fr: 'Projets' } },
  { href: '#skills', emoji: '🛠️', label: { en: 'Skills', fr: 'Compétences' } },
  { href: '#hobbies', emoji: '❤️', label: { en: 'Hobbies', fr: 'Loisirs' } },
  { href: '#github-stats', emoji: '📊', label: 'GitHub' }
]

const CONTACT_LINKS = [
  {
    href: 'https://www.linkedin.com/in/thibaultgarel/',
    label: '💼 LinkedIn',
    className: 'text-blue-600'
  },
  {
    href: 'https://github.com/Thibault-GAREL',
    label: '🐱 GitHub',
    className: 'text-purple-600'
  },
  {
    href: 'https://huggingface.co/Thibault-GAREL',
    label: '🤗 Hugging Face',
    className: 'text-yellow-600'
  },
  {
    href: 'https://scholar.google.com.au/citations?hl=fr&user=VEBOeF4AAAAJ',
    label: '🎓 Google Scholar',
    className: 'text-blue-600'
  },
  {
    href: 'mailto:thibault.garel@edu.ece.fr',
    label: '📬 Contact',
    className: 'text-green-600'
  }
]

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-streamlit-bg dark:bg-[#22272e]">
      {/* Header */}
      <header className="border-b border-streamlit-border dark:border-[#444c56] bg-white dark:bg-[#2d333b] sticky top-0 z-50">
        {/* Slimmer on desktop only, the phone header stays as it was */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-2">
          <div className="flex justify-between items-center gap-4">
            {/* Branding only - kept as a div (not <h1>) so the page has a single h1 (the hero), which is better for SEO. Same classes, identical rendering. */}
            <div className="text-xl font-bold text-streamlit-text dark:text-[#cdd9e5]">
              <T text={{ en: "Thibault GAREL's Portfolio", fr: 'Portfolio de Thibault GAREL' }} />
            </div>

            {/* Navigation (hidden on mobile). Between lg and xl the emojis go and
                the gaps tighten, so the French labels fit next to both toggles. */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap text-gray-600 dark:text-[#768390] hover:text-streamlit-text dark:hover:text-[#cdd9e5] transition-colors"
                >
                  <span className="hidden xl:inline">{link.emoji} </span>
                  <T text={link.label} />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/thibaultgarel/details/featured/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 dark:bg-[#2563eb] text-white rounded-lg hover:bg-blue-700 dark:hover:bg-[#1d4ed8] transition-colors text-sm font-semibold"
              >
                📄 CV
              </a>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        {/* Photo above the name on phones, to its left from tablet width up */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-6">
            <img
              src="https://github.com/Thibault-GAREL.png"
              alt="Thibault GAREL"
              className="w-40 h-40 flex-shrink-0 rounded-full border-4 border-streamlit-border dark:border-[#444c56] shadow-lg dark:shadow-[0_8px_16px_rgba(0,0,0,0.4)]"
            />
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-3">
                <T text={{ en: 'Hi! My name is Thibault GAREL', fr: "Bonjour\u00a0! Je m'appelle Thibault GAREL" }} />
              </h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
                {CONTACT_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className={`${link.className} hover:underline`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="text-lg text-gray-700 dark:text-[#adbac7] leading-relaxed text-center max-w-3xl mx-auto">
            <p className="mb-4">
              <T
                text={{
                  en: (
                    <>
                      I am currently in my 5th year of engineering at{' '}
                      <strong>École Polytechnique</strong>, where I am pursuing a Master 2 in{' '}
                      <strong>Data Science</strong>, as part of a double degree with{' '}
                      <strong>ECE Paris</strong>.
                    </>
                  ),
                  fr: (
                    <>
                      Je suis en 5e année d&apos;école d&apos;ingénieurs à l&apos;
                      <strong>École Polytechnique</strong>, où je suis un Master 2 en{' '}
                      <strong>Data Science</strong>, dans le cadre d&apos;un double diplôme
                      avec l&apos;<strong>ECE Paris</strong>.
                    </>
                  )
                }}
              />
            </p>

            <p className="mb-4">
              <T
                text={{
                  en: (
                    <>
                      Since 2023, I&apos;ve been building personal projects mostly on{' '}
                      <strong>AI</strong> 🤖.
                    </>
                  ),
                  fr: (
                    <>
                      Depuis 2023, je développe des projets personnels, surtout en{' '}
                      <strong>IA</strong> 🤖.
                    </>
                  )
                }}
              />
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-3">
              <span>
                <T text={{ en: "I'm an AI maker at", fr: 'Je suis AI maker chez' }} />
              </span>
              <div className="flex flex-col sm:flex-row items-center gap-3 bg-streamlit-secondary dark:bg-[#2d333b] px-4 py-3 rounded-lg border border-streamlit-border dark:border-[#444c56]">
                <div className="flex items-center gap-3">
                  <img
                    src="https://github.com/intelligenceLab-ECE.png"
                    alt="Intelligence Lab"
                    className="w-8 h-8 rounded-full shadow-md dark:shadow-[0_4px_8px_rgba(0,0,0,0.3)]"
                  />
                  <span className="font-bold">Intelligence Lab</span>
                </div>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                  <a
                    href="https://www.linkedin.com/company/intelligence-lab-by-ece"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    💼 LinkedIn
                  </a>
                  <a
                    href="https://github.com/intelligenceLab-ECE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:underline text-sm"
                  >
                    🐱 GitHub
                  </a>
                  <a
                    href="https://huggingface.co/ECE-ILAB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-yellow-600 hover:underline text-sm"
                  >
                    🤗 Hugging Face
                  </a>
                  <a
                    href="http://intelligencelab.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-[#768390] hover:underline text-sm"
                  >
                    🌐 <T text={{ en: 'Website', fr: 'Site web' }} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Academic Background and Professional Experience: two columns on
            desktop, one under the other on phones and tablets */}
        <div className="grid lg:grid-cols-2 lg:gap-x-8 items-start mb-12">
          <section id="academic-background" className="mb-12 lg:mb-0 scroll-mt-20">
            <h2 className="text-2xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-6 pb-2 border-b-2 border-streamlit-border dark:border-[#444c56]">
              🎓 <T text={{ en: 'Academic Background', fr: 'Parcours académique' }} />
            </h2>
            <AcademicTimeline />
          </section>

          <section id="experience" className="mb-12 lg:mb-0 scroll-mt-20">
            <h2 className="text-2xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-6 pb-2 border-b-2 border-streamlit-border dark:border-[#444c56]">
              💼 <T text={{ en: 'Professional Experience', fr: 'Expérience professionnelle' }} />
            </h2>
            <ProfessionalExperience />
          </section>
        </div>

        <Highlights />

        {/* All Projects: both views are built here, the client toggle picks one */}
        <ProjectsSection
          byCategory={<ProjectsByCategory />}
          byDate={<ProjectsByDate />}
          extra={
            <>
              <LearningNotes />
              <GroupProjects />
            </>
          }
          count={PROJECTS.length}
        />

        {/* Skills */}
        <section id="skills" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-6 pb-2 border-b-2 border-streamlit-border dark:border-[#444c56]">
            🛠️ <T text={{ en: 'Skills & Tools', fr: 'Compétences et outils' }} />
          </h2>

          {SKILL_GROUPS.map((group) => (
            <SkillCategory key={english(group.title)} title={group.title} skills={group.skills} />
          ))}

          <div className="text-center mt-8">
            <h4 className="text-xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-4">
              🌍 <T text={{ en: 'Languages', fr: 'Langues' }} />
            </h4>
            <p className="text-gray-600 dark:text-[#768390] text-lg mb-6">
              • 🇫🇷 <T text={{ en: 'French (Native)', fr: 'Français (langue maternelle)' }} />
              <br />• 🇬🇧{' '}
              <T text={{ en: 'English (B2)', fr: 'Anglais (B2)' }} /> - TOEIC 815 pts, Cambridge
              B2 First, DET 110 pts
              <br />• 🇩🇪 <T text={{ en: 'German (B1)', fr: 'Allemand (B1)' }} />
            </p>

            <h4 className="text-xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-4">
              🚗 <T text={{ en: 'Driving License', fr: 'Permis de conduire' }} />
            </h4>
            <p className="text-gray-600 dark:text-[#768390] text-lg">
              • <T text={{ en: 'Category B', fr: 'Permis B' }} />
            </p>
          </div>
        </section>

        {/* GitHub Statistics */}
        <section id="github-stats" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-6 pb-2 border-b-2 border-streamlit-border dark:border-[#444c56]">
            📊 <T text={{ en: 'My GitHub Statistics', fr: 'Mes statistiques GitHub' }} />
          </h2>

          <div className="flex flex-col md:flex-row gap-1 justify-center mb-6">
            <img
              src="https://github-readme-stats-fawn-mu-32.vercel.app/api?username=Thibault-GAREL&show_icons=true&theme=transparent&hide_border=true"
              alt="GitHub Stats"
              height="180"
            />
            <img
              src="https://github-profile-summary-cards-kappa.vercel.app/api/cards/most-commit-language?username=Thibault-GAREL&theme=transparent"
              alt="Most Used Languages"
              height="180"
            />
          </div>

          <div className="flex justify-center mb-6">
            <img
              src="https://streak-stats.demolab.com?user=Thibault-GAREL&theme=transparent&hide_border=true"
              alt="GitHub Streak"
              className="w-full max-w-3xl"
            />
          </div>

          <div className="flex justify-center mb-6">
            <img
              src="https://github-profile-summary-cards-kappa.vercel.app/api/cards/profile-details?username=Thibault-GAREL&theme=transparent"
              alt="Profile Details"
              className="w-full max-w-3xl"
            />
          </div>
        </section>

        {/* Hobbies */}
        <section id="hobbies" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-streamlit-text dark:text-[#cdd9e5] mb-6 pb-2 border-b-2 border-streamlit-border dark:border-[#444c56]">
            ❤️ <T text={{ en: 'Hobbies', fr: 'Loisirs' }} />
          </h2>

          <div className="space-y-6">
            {/* Chess */}
            <div className="text-center">
              <h3 className="text-xl font-semibold text-streamlit-text dark:text-[#cdd9e5] mb-4">
                ♟️ <T text={{ en: 'Chess', fr: 'Échecs' }} /> -{' '}
                <a
                  href="https://www.chess.com/member/T2G2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-[#539bf5] hover:underline"
                >
                  <T text={{ en: 'My Chess.com Profile', fr: 'Mon profil Chess.com' }} />
                </a>
              </h3>
              <div className="flex justify-center">
                <img
                  src="https://chess-stats-mu.vercel.app/api?username=T2G2"
                  alt="Chess.com Stats"
                  className="max-w-full"
                />
              </div>
            </div>

            {/* Sport */}
            <div className="text-center">
              <h3 className="text-xl font-semibold text-streamlit-text dark:text-[#cdd9e5] mb-2">
                🤺 Sport
              </h3>
              <p className="text-lg text-gray-600 dark:text-[#768390]">
                <T
                  text={{
                    en: '2-3 times per week: Fencing, Swimming, Tennis & Weight training',
                    fr: '2 à 3 fois par semaine\u00a0: escrime, natation, tennis et musculation'
                  }}
                />
              </p>
            </div>

            {/* Drawing */}
            <div className="text-center">
              <h3 className="text-xl font-semibold text-streamlit-text dark:text-[#cdd9e5] mb-2">
                🎨 <T text={{ en: 'Drawing', fr: 'Dessin' }} />
              </h3>
              <p className="text-lg text-gray-600 dark:text-[#768390]">
                <T
                  text={{
                    en: 'Watercolor, Inking & Digital painting',
                    fr: 'Aquarelle, encrage et peinture numérique'
                  }}
                />{' '}
                <em>
                  {/* The English text ends on a space, the French one on "l'" */}
                  (
                  <T
                    text={{
                      en: 'one-year evening course at ',
                      fr: "un an de cours du soir à l'"
                    }}
                  />
                  <a
                    href="https://www.cohl.fr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-[#539bf5] hover:underline"
                  >
                    École Émile Cohl
                  </a>
                  )
                </em>
              </p>

              {/* Hidden until the drawings are in my_art_gallery, same as the
                  commented-out block in the README. Uncomment to bring it back.

              <details className="mt-3 inline-block text-left">
                <summary className="cursor-pointer text-streamlit-text dark:text-[#cdd9e5] font-semibold hover:text-blue-600 dark:hover:text-[#539bf5]">
                  Click here to see my best artworks
                </summary>
                <div className="mt-2 ml-4">
                  <em className="text-gray-600 dark:text-[#768390]">
                    <a
                      href="https://github.com/Thibault-GAREL/my_art_gallery"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-[#539bf5] hover:underline"
                    >
                      Gallery coming soon...
                    </a>
                  </em>
                </div>
              </details>
              */}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-streamlit-border dark:border-[#444c56] pt-8 mt-16">
          <div className="text-center">
            <p className="text-gray-600 dark:text-[#768390] mb-4">
              <T text={{ en: 'Code created by me', fr: 'Code créé par moi' }} />, Thibault GAREL -{' '}
              <a
                href="https://github.com/Thibault-GAREL"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-[#539bf5] hover:underline"
              >
                GitHub
              </a>
            </p>
            <p className="text-lg mb-4 dark:text-[#adbac7]">
              <T text={{ en: 'Feel free to contact me!', fr: "N'hésitez pas à me contacter\u00a0!" }} /> 😊
            </p>
            <div className="flex justify-center gap-4">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className={`${link.className} hover:underline`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex justify-center mt-6">
              <img
                src="https://komarev.com/ghpvc/?username=Thibault-GAREL&label=Profile%20Views&color=0e75b6&style=flat"
                alt="Profile Views"
              />
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
