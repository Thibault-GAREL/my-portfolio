import { LEARNING_NOTES } from '@/data/learning-notes'
import { T } from '@/lib/i18n'
import Subsection from './Subsection'

/**
 * Learning notes, closed by default because they matter less than the
 * projects. Third part of All Projects, under its fold (2026-12-11). The
 * first line inside says what a learning note is.
 */
export default function LearningNotes() {
  return (
    <Subsection
      id="projects-learning-notes"
      emoji="📚"
      title={{ en: 'Learning notes', fr: "Notes d'apprentissage" }}
    >
      <p className="text-sm italic text-gray-600 dark:text-[#768390] mb-4">
        <T
          text={{
            en: 'Notes where I explain one aspect of AI, to understand it in depth myself.',
            fr: "Des notes où j'explique un aspect de l'IA, pour bien le comprendre moi-même."
          }}
        />
      </p>
      <ul className="space-y-4">
        {LEARNING_NOTES.map((note) => (
          <li key={note.link} className="flex gap-3">
            <span className="text-lg">{note.emoji}</span>
            <div>
              <a
                href={note.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold text-blue-600 dark:text-[#539bf5] hover:underline"
              >
                {note.name}
              </a>
              <p className="text-sm text-gray-600 dark:text-[#768390]">
                <T text={note.description} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Subsection>
  )
}
