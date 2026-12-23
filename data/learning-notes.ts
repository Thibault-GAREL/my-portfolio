import type { Localized } from '@/lib/i18n'

export type LearningNote = {
  emoji: string
  name: string
  link: string
  description: Localized
}

/**
 * Documentation-first repositories, with no shipped code yet. They are not
 * projects, so they stay out of projects.ts (no card, no date, no Gantt bar).
 */
export const LEARNING_NOTES: LearningNote[] = [
  {
    emoji: '🔁',
    name: 'LLM Harness',
    link: 'https://github.com/Thibault-GAREL/LLM_harness',
    description: {
      en: 'How the loop, the tools and the context engineering turn a stateless language model into an agent',
      fr: "Comment la boucle, les outils et l'ingénierie du contexte transforment un modèle de langage sans mémoire en agent"
    }
  },
  {
    emoji: '🌊',
    name: 'Transformer Alternatives',
    link: 'https://github.com/Thibault-GAREL/Transformer_alternative',
    description: {
      en: 'State space models, linear attention, modern RNNs and hybrids, or what replaces attention once the KV cache stops fitting',
      fr: "Modèles à espace d'états, attention linéaire, RNN modernes et hybrides, ou ce qui remplace l'attention quand le cache KV ne tient plus en mémoire"
    }
  },
  {
    emoji: '🎯',
    name: 'Native Sparse Attention',
    link: 'https://github.com/Thibault-GAREL/Native_Sparse_Attention',
    description: {
      en: 'Sparse attention learned from pretraining, or how DeepSeek makes each query read 5.6k tokens instead of 65k without losing quality',
      fr: "Une attention sparse apprise dès le pré-entraînement, ou comment DeepSeek fait lire à chaque requête 5,6k tokens au lieu de 65k sans perte de qualité"
    }
  },
  {
    emoji: '🎲',
    name: 'Types of Generative Models',
    link: 'https://github.com/Thibault-GAREL/Type_of_Generative_models',
    description: {
      en: 'The six families of generative models side by side, from autoregressive models to diffusion and flow matching, and what each one gives up',
      fr: 'Les six familles de modèles génératifs comparées, des modèles autorégressifs à la diffusion et au flow matching, et ce que chacune sacrifie'
    }
  },
  {
    emoji: '🔀',
    name: 'Error Correction in Discrete Diffusion',
    link: 'https://github.com/Thibault-GAREL/On_the-Error-Correcting_Effects_of_Stochasticity_in_Discrete_Diffusion_project',
    description: {
      en: 'Why the random back and forth moves of a discrete diffusion sampler repair its errors, and why their dose must be tuned, tested on MNIST',
      fr: "Pourquoi les allers-retours aléatoires d'un échantillonneur de diffusion discrète réparent ses erreurs, et pourquoi il faut en doser la quantité, testé sur MNIST"
    }
  }
]
