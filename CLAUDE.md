# CLAUDE.md - Guide de continuité du projet

Ce fichier assure la continuité du travail entre les sessions Claude Code (cloud) et le développement local sur VS Code. Il capture le contexte complet du projet, les décisions prises, les conventions et les prochaines étapes.

Dernière mise à jour : 2026-12-10

---

## 1. CONTEXTE DU PROJET

### Objectif général

Portfolio web personnel de **Thibault GAREL**, étudiant ingénieur en 5ème année à l'École Polytechnique (Master 2 Data Science, en double diplôme avec l'ECE). Le site présente son parcours académique, ses expériences professionnelles, ses projets (personnels et de groupe), ses compétences, ses statistiques GitHub et ses hobbies.

Le portfolio est aligné avec le README GitHub de Thibault : plusieurs sections du site sont des reprises "natives" (React/Tailwind) de contenus initialement conçus en Markdown/SVG pour le README.

- URL de production (Vercel) : `https://thibault-garel.vercel.app/`
- Compte GitHub : `Thibault-GAREL`

### Stack technique

- **Next.js 14.0.4** avec App Router
- **React 18.2.0** / react-dom 18.2.0
- **TypeScript 5.3.3**
- **Tailwind CSS 3.3.6** avec `darkMode: 'class'`
- **PostCSS 8.4.32** + autoprefixer 10.4.16
- Export statique : `next.config.js` utilise `output: 'export'` et `images.unoptimized: true` (site statique, pas de serveur Node en prod)

### Architecture générale (structure des dossiers)

```
my-portfolio/
├── app/
│   ├── page.tsx          # Assemblage des sections (~380 lignes, composant serveur)
│   ├── layout.tsx        # Métadonnées, SEO, JSON-LD + script anti-flash du dark mode
│   ├── globals.css       # Tailwind + ombres des cartes + couleurs des frises
│   └── icon.png          # Favicon (logo Intelligence Lab, 460x460, ~34 Ko) - détecté automatiquement par Next.js
├── components/           # Un fichier par composant
│   ├── Highlights.tsx           # Selected Work : les 6 entrées mises en avant, avant tout le reste
│   ├── ProjectsSection.tsx      # 'use client' : All Projects, toggle By Category / By Date + pli flouté
│   ├── ProjectsByCategory.tsx   # Vue par catégorie (rend les variants OPENER, ancres projects-*)
│   ├── ProjectsByDate.tsx       # Vue par année + Gantt repliable
│   ├── ProjectCard.tsx          # Carte projet (sans state, ombres en CSS) + Card, la carte nue partagée
│   ├── GanttChart.tsx           # Diagramme de Gantt
│   ├── AcademicTimeline.tsx     # Frise du parcours académique
│   ├── ProfessionalExperience.tsx  # Frise des expériences, repliable
│   ├── LearningNotes.tsx        # Liste repliable des repos de documentation (fermée par défaut)
│   ├── GroupProjects.tsx        # Les 3 projets de groupe
│   ├── SkillCategory.tsx        # Une catégorie de compétences
│   ├── LanguageToggle.tsx       # 'use client' : bascule anglais / français
│   └── ThemeToggle.tsx          # 'use client' : bascule du dark mode
├── data/                 # SOURCE UNIQUE de tout le contenu
│   ├── projects.ts       # Tous les projets, saisis une seule fois
│   ├── highlights.ts     # Selected Work, dérivé de projects.ts sauf le hackathon CND et la carte RL
│   ├── categories.ts     # Couleurs, emoji, titres, groupes du Gantt
│   ├── academic-years.ts # Bornes des années scolaires + calcul de l'année d'un projet
│   ├── learning-notes.ts # Les repos de documentation (LLM Harness, Transformer Alternatives), hors projects.ts
│   └── skills.ts         # Compétences et outils
├── lib/
│   ├── format.ts         # formatDateRange, monthLabel, compareByStartDate (dans les deux langues)
│   ├── i18n.tsx          # Types Localized / Text, composant T, english()
│   └── reveal.ts         # Cercle qui grandit depuis un bouton, partagé par les deux bascules
├── public/
│   ├── favicon.ico       # vrai .ico multi-tailles 16/32/48 généré depuis app/icon.png (réparé 2026-10-12)
│   ├── robots.txt
│   └── sitemap.xml
├── PROJECT_DATES_REFERENCE.md  # Document de référence des dates corrigées des projets
├── tailwind.config.js    # darkMode: 'class' + couleurs "streamlit"
├── next.config.js        # output: 'export'
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE
```

### Ordre des sections de la page

Assemblé par le composant `Home` dans `app/page.tsx` :

1. **Header** (sticky) : titre + menu de navigation (desktop uniquement) + bouton CV + toggle dark mode
2. **Hero** : photo de profil (160px), nom, liens de contact (LinkedIn, GitHub, Hugging Face, Google Scholar, Contact)
3. **Academic Background** (`id="academic-background"`) : frise chronologique via `<AcademicTimeline />`
4. **Professional Experience** (`id="experience"`) : frise chronologique repliable via `<ProfessionalExperience />`
5. **Selected Work** (`id="selected-work"`, ajouté le 2026-12-10) : `<Highlights />`, six cartes au plus (voir « Selected Work et All Projects » en section 2). Le lien « Projects » du menu pointe ici.
6. **All Projects** (`id="projects"`, ex Featured Projects) : toggle "By Category / By Date" à droite du titre, puis `<ProjectsByCategory />` ou `<ProjectsByDate />`, replié sous un flou progressif tant qu'on n'a pas cliqué sur « Show all N projects »
7. **Learning notes** (`id="projects-learning-notes"`, ajouté le 2026-10-29, **dans All Projects** sous le pli depuis le 2026-12-11) : `<LearningNotes />`, un `details` fermé par défaut avec une liste légère (emoji, lien, une phrase), sans logo, sans couleur de catégorie, sans date. Ce sont des repos de documentation sans code livré, donc ils ne sont pas dans `projects.ts` (ni carte, ni Gantt). Même section repliable dans le README GitHub, juste avant Group Projects.
8. **Group Projects** (`id="projects-group-projects"`) : projets de groupe (Resiliant AI, CND), dans un `details` fermé par défaut depuis le 2026-12-10, même modèle que Learning notes, et **dans All Projects** sous le pli depuis le 2026-12-11. Son titre a la couleur du texte de la page, comme les autres titres (il était turquoise).
9. **Skills & Tools** (`id="skills"`) : plusieurs `<SkillCategory />` + section Languages (parlées) + Driving License
10. **GitHub Statistics** (`id="github-stats"`) : stats GitHub en thème transparent
11. **Hobbies** (`id="hobbies"`) : Chess, Sport, Drawing
12. **Footer** : liens de contact + badge profile views

### Où vit quoi

- `app/page.tsx` : assemble les sections, sans aucun state. C'est un **composant serveur**. Il passe les deux vues de projets en props à `ProjectsSection`, qui est le seul à porter le toggle côté client.
- `data/projects.ts` : les 33 projets. **Un projet est saisi une seule fois.** Seules les dates ISO (`start`, `end`) sont écrites à la main, tout le reste en est dérivé.
- `data/categories.ts` : `CATEGORIES` (emoji + hex), `CATEGORY_SECTIONS` (ordre d'affichage), `REINFORCEMENT_LEARNING` (le groupe qui coiffe 5 catégories), et les helpers `categoryBadge()`, `categoryBadgeStyle()`, `toGanttCategory()`. Les RGB sont calculés depuis les hex, plus jamais saisis en double.
- `data/academic-years.ts` : bornes des années scolaires (septembre -> août) et `academicYearFor()`. Le Gantt y prend ses bandes d'en-tête, les cartes y prennent leur année. Une seule définition pour les deux.
- `lib/format.ts` : `formatDateRange()` (le libellé "Mar - Apr 2026" / "mars - avr. 2026" affiché sur les cartes), `monthLabel()` (axe du Gantt) et `compareByStartDate()`.
- `lib/i18n.tsx` : le mécanisme des deux langues (voir "Deux langues sur la même URL" en section 2).
- Un projet avec plusieurs destinations (OPENER : Paper, Models, Code, et Law-OPENER : Paper, Code, projet séparé ajouté le 2026-10-21 comme dans le README) porte un champ `variants` : la vue Catégorie rend une carte par variant, la vue Date et le Gantt n'en rendent qu'une. Quand tous les projets d'une catégorie ont des variants (Research paper), la vue Catégorie donne à chacun un titre encadré de deux traits à la couleur de la catégorie (`RuledHeading`, le même que les sous-catégories RL), pour bien séparer OPENER et Law-OPENER.
- Un nom trop long pour une barre de Gantt porte un champ `ganttLabel`.

### État d'avancement actuel

Le portfolio est **fonctionnel et déployé**. Toutes les demandes de la session cloud ont été implémentées, commitées et poussées sur la branche `claude/streamlit-portfolio-site-SBykX`.

**Fait (dernière session cloud, dans l'ordre chronologique des commits) :**
- Tri chronologique des projets 4ème année, puis de toutes les années
- 2 boutons GitHub pour le projet de groupe Resiliant AI (repo "test" + repo "Dataset & Benchmark")
- Correction transparence des stats GitHub (mobile puis dark mode) -> thème `transparent` partout
- Correction layout mobile des cartes projets (badge de catégorie centré au-dessus du titre sur mobile)
- Renommage "n8n Automation" -> "Applied AI Workflows" (emoji 🤖) partout
- Déplacement du toggle "By Category / By Date" du header vers la section Featured Projects
- Ajout de la section Hobbies (Chess, Sport, Drawing) après les GitHub stats
- Ajustements Hobbies : titres plus petits (`text-xl`), contenu centré (sauf le titre "Hobbies"), tailles de texte uniformisées (`text-lg`)
- Ajout de la section Languages parlées (Français natif, Anglais avancé - TOEIC 815 pts)
- Ajout du permis de conduire (Category B)
- Ajout de la frise Academic Background (composant React natif), placée avant les projets
- Ajout du menu de navigation + bouton CV (lien LinkedIn Featured) dans le header
- Ajout d'un bouton Home (ancre `#top`)
- Ajout de la frise Professional Experience repliable
- Ajout du lien Google Scholar (entre Hugging Face et Contact, dans Hero et Footer)
- Ajout de la catégorie **Research paper** (📄, `#FFD21E`) et du projet **OPENER** (3 cartes : Paper vers Google Scholar, Models vers la collection Hugging Face, Code vers GitHub), placée en premier dans Featured Projects, avant Generative AI. Une seule entrée OPENER dans la vue By Date et dans le Gantt, la vue By Category porte les 3 destinations.
- Scission de **Generative AI** en deux catégories (2026-09-18), dans cet ordre après Research paper : **📝 Language Models** (`#6e40c9`, l'ancien violet : Original LLM, RAG PDF ChatBot, CLIP Embedding Tools, Modern LLM) puis **🖼️ Vision Models** (`#c026d3`, fuchsia : GAN, LoRA Stable Diffusion, World Models). Même découpage dans le README GitHub. CLIP a d'abord été rangé dans Vision Models, puis déplacé dans Language Models à la demande de Thibault.
- Unification des couleurs Reinforcement Learning (2026-09-18) : les six sous-catégories et le titre du groupe prennent le vert Decision Tree `#22c55e` (constante `RL_GREEN`). Les badges gardent leur libellé propre. Même changement dans le README GitHub (cartes et ombres des logos).
- Frises Academic et Experience alignées sur le CV du 2026-09-17, comme les SVG du README : 4 étapes académiques (Polytechnique, ECE Paris 2022-2027 en une carte, Napier, Bac) et 6 expériences (ajout des deux jobs d'été Solvay, LyRIDS terminé en août 2026).
- "Dézoom" du site (2026-09-19), en ajustements ciblés validés par Thibault, pour moins défiler : présentation avec la photo à gauche du nom à partir de `md` (photo 160 → 112 px, titre `sm:text-5xl` → `sm:text-4xl`, intro `text-xl` → `text-lg`), titres de section `text-4xl` → `text-3xl`, marges entre sections `mb-16` → `mb-12`, cartes projets compactes en gardant 2 colonnes (image 128 → 96 px, padding `p-4` → `p-3`, titre `text-lg` → `text-base`), bandeau affiné sur PC seulement (`lg:py-2`, `lg:text-xl`), le bandeau téléphone reste identique. Mesuré en 1440×900 : page 12,3 → 10,4 écrans, projets 6,7 → 5,4 écrans. En mobile : page 18,8 → 16,3 écrans, projets 11 → 9 écrans.

- Ordre des cartes de la vue By Category aligné sur le README (2026-09-20) : constante `CATEGORY_CARD_ORDER` dans `data/projects.ts`, qui liste les ids dans l'ordre du README pour les seules catégories où il diffère du tri par date (Language Models, Q-Learning, PPO, Games). Les autres catégories gardent le tri par date, qui correspond déjà au README. La vue By Date et le Gantt trient toujours par date. Quand l'ordre du README change, mettre à jour cette constante.
- **Du plus récent au plus ancien** (2026-12-11, demande de Thibault : les projets les plus vieux en dernier). `compareNewestFirst` de `lib/format.ts` trie toutes les listes : la vue By Date (5e année en premier, puis du plus récent au plus ancien dans chaque année) et l'intérieur de chaque catégorie de la vue By Category. `CATEGORY_CARD_ORDER` ne garde que les ordres choisis à la main : Research paper (OPENER avant Law-OPENER, comme Selected Work et le README), Language Models (Original LLM en premier) et Games (le jeu Snake en premier). Q-Learning, PPO et World Models en sont sortis : PPO et World Models lisaient déjà du plus récent au plus ancien, et Q-Learning mettait le Q-Learning de 2023 en premier, il passe maintenant en dernier. **Écart assumé avec le README**, où Q-Learning garde son ancien ordre. Seul le Gantt reste du plus ancien au plus récent, ses lignes suivent l'axe du temps.
- **Écart connu, laissé tel quel** : "Walking AI - Genetic Algorithm" pointe vers `Quadruped-AI` ici et vers `test_box2D_pygame` dans le README. Thibault a indiqué qu'il s'agit de deux projets différents, donc le projet manquant reste à ajouter des deux côtés.

- Deuxième passe sur les titres (2026-09-20), jugés encore trop gros : échelle unifiée 30 / 24 / 20 / 16 / 15 (voir "Données de référence : échelle typographique"), titre du bandeau à 20 aussi sur téléphone, intro limitée à `max-w-3xl`. Les boutons By Category / By Date ont été laissés en 16 sur demande de Thibault.

- Frises Academic et Experience sur deux colonnes (2026-09-20) : elles sont dans une grille `lg:grid-cols-2` dans `page.tsx`, côte à côte sur PC et l'une sous l'autre en dessous de `lg`. Cartes compactées (`p-3`, titre `text-base`, tag `text-xs`, `space-y-3`, pastilles remontées à `top-[22px]` pour rester alignées) et `max-w-4xl` retiré, chaque frise remplissant sa colonne. `ProfessionalExperience` rend la frise deux fois via un composant interne `Timeline` : visible directement en `hidden lg:block` sur PC (sinon la colonne de droite serait vide) et derrière le `details` repliable en `lg:hidden` sur téléphone et tablette, pour ne pas rallonger la page. Photo de la présentation remise à 160 px (`w-40`) à la demande de Thibault.

- Cadres de famille dans la vue By Category (2026-09-20) : chaque catégorie est entourée d'un cadre `border-2` de sa couleur (composant `CategoryBox` dans `ProjectsByCategory.tsx`), avec le titre posé sur le trait du haut, sur fond de page. Les traits horizontaux de part et d'autre du titre ont disparu à ce niveau. Reinforcement Learning a **un seul** cadre pour tout le groupe, ses 6 sous-catégories gardent leur titre à filets à l'intérieur. La vue By Date et les Group Projects ne sont pas concernés.

- Échange de couleurs et suppression de Robotics (2026-09-20) : Language Models prend le fuchsia `#c026d3` de Vision Models, Vision Models prend le rouge `#ef4444`. La catégorie Robotics disparaît, son unique projet rejoint Language Models sous le nom **Robot Controlled by Local LLM** (dépôt renommé `Robot_Controlled_by_Local_LLM`). L'ancien nom parlait de RAG et de commandes vocales, les deux étaient faux : le projet fait tourner un Mistral local via Ollama qui traduit des phrases en codes moteur.

- Logos alignés sur le README (2026-09-21) : les cartes projets affichent les fichiers de `Logo_Featured_Projects_compressed/` du dépôt profil (via `PROFILE_ASSETS`), dans une boîte de 200×138 en `object-contain`, donc jamais rognés, avec leurs coins arrondis et leur ombre de couleur déjà cuits dans l'image. Les logos de groupe viennent de `Logo_Group_Projects_compressed/`, font tous 208×208 et occupent toute la hauteur intérieure de leur carte. Comme les trois cartes ont un nombre différent de membres d'équipe, leur grille porte `lg:min-h-[208px]` (la hauteur de la plus haute, celle à 7 membres), ce qui leur donne la même hauteur et donc des logos de taille identique. Le champ `logoFit` de `GroupProjects.tsx` a disparu avec le rognage.

- Cartes projets empilées sur petit écran (2026-09-21) : `ProjectCard` passe en `flex-col` avec le logo en haut sur toute la largeur (boîte `w-full h-[160px]`) et le texte en dessous. Le retour en `flex-row` (logo à gauche) se fait à partir de **`lg`**, pas de `md`. À 768 px la carte fait déjà deux colonnes, donc environ 360 px, et un logo de 200 px n'y laissait que 140 px de texte, avec le badge de catégorie coupé et des titres sur quatre lignes. Vérifié en 390, 768 et 1280 px.

> Piège de mesure : sur Windows, `chrome --headless --window-size=390,...` ne donne pas un viewport de 390 px (la fenêtre a une largeur minimale, mesurée à 482 px), et la capture est quand même produite en 390 de large, donc elle ment. Pour mesurer une largeur téléphone, charger le site dans une page contenant un `<iframe width:390px>` et capturer cette page.

- Passe SEO technique "cachée" (2026-10-12), sans aucun changement de contenu ni d'apparence du site, à la demande de Thibault. Rien de visible n'a bougé, seulement le `<head>` et des fichiers techniques :
  - **`public/favicon.ico` réparé** : c'était un faux fichier texte de 11 octets ("placeholder"), donc invalide. C'était la cause la plus probable de l'absence du logo dans les résultats de recherche. Régénéré en vrai `.ico` multi-tailles (16/32/48, ~15 Ko) à partir de `app/icon.png` avec ImageMagick (`convert`). Commande : `convert app/icon.png -resize 48x48 \( -clone 0 -resize 16x16 \) \( -clone 0 -resize 32x32 \) public/favicon.ico`.
  - **`app/apple-icon.png`** ajouté (180×180, dérivé de `app/icon.png`) : convention de fichier Next.js, injecte `<link rel="apple-touch-icon">` sans doublon.
  - **`app/manifest.ts`** ajouté : génère `/manifest.webmanifest` et sa balise `<link rel="manifest">`. En `display: 'browser'` exprès, pour ne rien changer visuellement (ce n'est pas une PWA, juste un signal de qualité). `theme_color`/`background_color` en blanc, aucune balise `<meta name="theme-color">` ajoutée (pas de teinte de la barre du navigateur).
  - **`app/layout.tsx`** : ajout de `metadataBase`, `applicationName`, `category`, `formatDetection`, `og:image:type`. JSON-LD passé en `@graph` relié par `@id` : `Person` + `WebSite` + `ProfilePage`. Ajout du profil **Google Scholar** dans `sameAs` et de `knowsLanguage: ['French', 'English']`.
  - **`public/sitemap.xml`** : `lastmod` rafraîchi (2026-10-12).
  - Vérifié : `npx tsc --noEmit` propre, `npx next build` passe, et le `<head>` généré (`out/index.html`) contient une seule balise par icône (pas de doublon) et un JSON-LD valide.
  - Décision Open Graph tranchée : **on garde la photo GitHub** en carte `summary`. Grande carte `summary_large_image` et logo Intelligence Lab en image de partage écartés par Thibault (le 2026-10-12).

- Correction des 2 problèmes signalés par Bing Webmaster Tools (2026-10-12), toujours sans aucun changement visuel :
  - **Plusieurs `<h1>`** : le titre du header (branding "Thibault GAREL's Portfolio") est passé de `<h1>` à `<div>` avec les mêmes classes (rendu identique). La page n'a plus qu'une seule `<h1>`, le titre du Hero "Hi! My name is Thibault GAREL".
  - **Meta description trop longue** : raccourcie de ~240 à 152 caractères dans `app/layout.tsx`, en gardant les mots-clés (AI, Data Science, ML, computer vision, École Polytechnique).
  - Bing avait déjà **indexé** le site et détecté le JSON-LD avant ces corrections.

- Bascule anglais / français (2026-10-14) : bouton « FR » / « EN » entre le CV et le 🌙, même taille que lui, qui affiche la langue vers laquelle on bascule. Anglais par défaut, même pour un navigateur en français. Le choix est gardé dans `localStorage` (clé `lang`). Tout le site est traduit (descriptions, frises, projets de groupe, compétences, Gantt, dates), sauf les noms de projets (ceux des dépôts GitHub) et les cartes externes (stats GitHub, Chess.com). Les catégories sont traduites ("Modèles de langage", "Apprentissage par renforcement"). Entre `lg` et `xl`, le menu du bandeau perd ses emojis et resserre ses espaces, sinon il ne tenait plus sur une ligne à 1024 px avec le bouton en plus.

- Catégorie World Models (2026-11-01) : World Models (jusque-là dans Vision Models) et Snake AI - World Model (jusque-là sous-catégorie du RL) forment une catégorie à part **🌍 World Models** (`#a0522d`, terre sienne), entre Vision Models et Neural Networks, avec sa propre entrée dans la légende du Gantt. Même découpage dans le README GitHub. Reinforcement Learning passe à 5 sous-catégories. `CATEGORY_CARD_ORDER` gagne une entrée, car l'ordre du README (from scratch puis Snake) diffère du tri par date. Les logos sont renommés `wm_from_scratch.png` et `wm_snake.webp` : le dépôt profil doit être poussé avant ce dépôt, sinon ces deux images sont en 404.

- 5e année 2026-2027 (2026-11-25) : nouvelle entrée `5th` / `5e` dans `data/academic-years.ts` (bande rose `#FCE4EC`). Le Gantt va désormais jusqu'au 31 août 2027 (`TIMELINE_END`), avec 2026 complète et 2027 dans les années civiles. Avant, il s'arrêtait au 30 septembre 2026 et la barre de J-space (novembre 2026) sortait du graphique. J-space est le premier projet en 5e année, la vue By Date gagne donc un bloc « 5th Year ».

**En cours / non tranché :** voir sections 5 et 6.

---

## 2. DÉCISIONS TECHNIQUES PRISES

### Selected Work et All Projects (2026-12-10)

- **Pourquoi** : en entretien, Thibault a été interrogé en détail sur un vieux projet rapide. Les visiteurs doivent regarder d'abord ses travaux les plus aboutis. Même découpage dans le README GitHub (section « ⭐ Selected Work », puis « 🗂️ All Projects » dans un `details`).
- **Selected Work** (`data/highlights.ts`, composant `Highlights`) : six entrées au plus, choisies par Thibault (ordre au point suivant). OPENER (la carte du papier de journal, qui mène au **GitHub** tant que le papier n'est pas publié), Law-OPENER (la carte du papier NLLP, vers l'ACL Anthology), le hackathon CND (lien `https://lnkd.in/p/eQRW2rQ9`, logo `group_hackathon_cnd_tile.png` du dépôt profil, l'emblème sur le même turquoise que le logo de groupe mais en 3:2), Original LLM, la librairie de réseaux de neurones en C, et **RL Algorithms Compared**. Celle-ci résume tout le RL, avec le logo de Snake PPO, et c'est une ancre interne : elle déplie All Projects et descend sur le bloc Reinforcement Learning. Ses dates et ses années (« 1st - 4th year », `yearSpanLabel`) sont calculées sur tous les projets RL.
- **Ordre** (ordre d'importance de Thibault, 2026-12-11) : les deux papiers, Original LLM, le hackathon CND, le réseau de neurones en C, puis la carte RL. C'est l'ordre du tableau `HIGHLIGHTS`.
- **Trois parties dans All Projects** (2026-12-11, comme le README) : sous le pli, **💻 Personal Projects** (ouvert par défaut, il contient la vue Catégorie ou Date), puis **📚 Learning notes** (fermé) et **👥 Group Projects** (ouvert par défaut lui aussi, demande de Thibault du 2026-12-11), via la prop `extra` de `ProjectsSection`, rendue côté serveur par `page.tsx`. Les trois passent par `components/Subsection.tsx` : un `details` aligné à gauche, titre `h3` `text-xl` (le niveau d'un titre de catégorie), ids `projects-personal`, `projects-learning-notes`, `projects-group-projects`, donc un lien vers eux déplie la liste. **Groupe nommé `group/sub`** pour la flèche et le texte « Click to expand / collapse » : avec un `group` simple, le details ouvert de Personal Projects aurait aussi tourné la flèche du Gantt qu'il contient. Tant que la liste est repliée, un clic sur un de ces titres déplie la liste au lieu de refermer la partie (`onClickCapture` sur le pli). En dépliant vers une ancre, `ProjectsSection` rouvre aussi les `details` qui la contiennent, au cas où Personal Projects a été fermé à la main. Learning notes ouvre sur la phrase choisie par Thibault le 2026-12-11, **dans** le details et pas dans le titre : « Notes where I explain one aspect of AI, to understand it in depth myself. » (« Des notes où j'explique un aspect de l'IA, pour bien le comprendre moi-même. »), la même que dans le README.
- **Rien n'est saisi deux fois** : une entrée liée à un projet lit son texte, son image et ses dates dans `projects.ts` (`fromProject`). Seuls le CND et la carte RL sont écrits dans `highlights.ts`. Les entrées restent aussi dans All Projects.
- **Ajouter ou retirer une entrée** : seulement sur demande de Thibault, et toujours des deux côtés (README et portfolio). Un nouveau projet va dans All Projects, jamais dans Selected Work par défaut.
- **Le pli d'All Projects** : la liste est coupée à 40rem (`.projects-fold` dans `globals.css`) sous 7 couches de `backdrop-filter` (0,5 à 32 px), chacune masquée sur une bande plus basse, puis un dégradé vers la couleur de la page. Effet « article payant ». Le bouton « Show all N projects » déplie, « Show less » replie. **Un clic sur la partie floue déplie aussi** (`.projects-fold-catcher`, les 60 % du bas, là où le flou se voit, demande de Thibault du 2026-12-10). Les cartes floues ne sont donc plus des liens, et les premières cartes, nettes, restent cliquables. Thibault tient à cet aperçu : le titre Research paper, OPENER et la première rangée nets, puis le flou qui commence. Le teaser du README reprend exactement ce début. Toutes les cartes restent dans le HTML, donc l'indexation ne change pas. `overflow: clip` empêche Tab de faire défiler la boîte repliée.
- **Ancres qui déplient** : un lien vers une ancre qui commence par `#projects-` déplie la liste, passe en vue Catégorie et descend dessus (écouteur de clic et lecture du hash au chargement dans `ProjectsSection`). Chaque cadre de catégorie porte un id `categoryAnchor()` (`projects-reinforcement-learning`, `projects-language-models`...) et la liste porte `projects-all`, la cible du teaser flouté du README. Vérifié dans Chrome le 2026-12-10 : clic sur la carte RL, et arrivée par `/#projects-all`.
- **Ordre de push** : le logo du CND vient du dépôt profil, donc pousser `Thibault-GAREL` avant ce dépôt, sinon l'image est en 404.

### Source unique des projets, et tout ce qui peut être dérivé l'est

- **Le problème d'origine** : chaque projet était saisi trois fois (vue Catégorie, vue Date, Gantt). Les copies avaient divergé, six informations se contredisaient d'une vue à l'autre (Attraction/Repulsion affichait "Jan - Sep 2025" sur sa carte et une barre d'une semaine dans le Gantt, les projets Unity portaient deux badges différents selon la vue, etc.).
- **Décision** : `data/projects.ts` est la seule saisie. Les trois vues en dérivent.
- **Seules les dates ISO sont écrites à la main.** Le libellé affiché ("Mar - Apr 2026") vient de `formatDateRange()`, l'année scolaire de `academicYearFor()`. Aucun des deux ne peut plus contredire la barre du Gantt.

### L'année scolaire d'un projet : le milieu de sa période décide

- **La date prime toujours sur l'information d'année.** Un projet ne porte plus de champ `year`.
- Un projet à cheval sur deux années (juillet à octobre) est classé dans l'année où se situe le **milieu** de sa période, pas son début ni sa fin. C'est `academicYearFor()` dans `data/academic-years.ts`.
- Les bornes sont celles de la frise Academic Background : l'année scolaire va de septembre à août, et 2022-2023 est la 1ère année.
- Conséquence assumée : 18 projets sur 33 ont changé d'année lors du passage au calcul, et la vue By Date les replace automatiquement dans le bon bloc.
- **Cas limite à connaître** : "Robot Controlled by Local LLM" (22 juil. au 11 oct. 2025) a son milieu au 31 août, soit un jour avant la bascule, donc il est classé en 3rd year. Pour le faire basculer, il faut corriger ses dates réelles, pas ajouter une exception.

### Frises chronologiques : React natif plutôt que SVG embarqué

- Thibault a d'abord conçu ses frises (Academic Background, Professional Experience) en **SVG** pour son README GitHub, avec deux variantes (light et dark, via `prefers-color-scheme`).
- Décision retenue pour le portfolio : **reconstruire ces frises en composants React/Tailwind natifs** plutôt que d'embarquer le SVG.
- Raisons :
  - Responsive (adaptation mobile via classes `sm:`)
  - Compatible avec le dark mode **par classe** du portfolio (le SVG utilisait `prefers-color-scheme`, incompatible avec le toggle manuel)
  - Cohérence visuelle avec les autres cartes du site
- Le contenu et la palette de couleurs des SVG ont été conservés fidèlement.

### Dark mode par classe (et non `prefers-color-scheme`)

- Le projet utilise `darkMode: 'class'` (Tailwind). **La classe `dark` sur `<html>` est la seule source de vérité**, il n'y a aucun state React du thème.
- Un script inline dans le `<head>` (`app/layout.tsx`) pose la classe **avant le premier paint**, en lisant `localStorage` puis en retombant sur `prefers-color-scheme` à la première visite. C'est ce qui supprime le flash blanc. `<html>` porte donc `suppressHydrationWarning`.
- `ThemeToggle` bascule la classe et écrit dans `localStorage` (dans un `try/catch`, la navigation privée peut refuser). Son icône est en CSS pur (`dark:hidden` / `hidden dark:inline`), donc elle ne peut pas afficher un état différent du thème réel.
- **Le changement est révélé par un cercle qui grandit depuis le bouton** (View Transitions API). Le JS ne fait que mesurer l'origine et le rayon, l'animation est dans `globals.css` (`@keyframes theme-reveal`, sur `::view-transition-new(root)`). Sans l'API (Firefox, Safari ancien) ou en `prefers-reduced-motion`, la bascule est directe. Seul token d'easing du projet : `--ease-out` dans `:root`.
- **Piège identifié** : les badges/stats GitHub utilisaient au départ des `<picture>` avec `media="(prefers-color-scheme: dark)"`, qui suit la préférence **système** et non la classe du site. Cela cassait l'affichage. Corrigé (voir section 5).
- **Ancien pattern supprimé** : les composants détectaient le thème avec un state `isDark` + un `MutationObserver` sur `document.documentElement` (quatre copies, dont une par carte projet). Remplacé par des variables CSS. Ne pas le réintroduire.

### Deux langues sur la même URL (2026-10-14)

- **Choix de Thibault** : une seule URL, un bouton comme celui du dark mode. Écarté : deux URL (`/` et `/fr`), qui auraient permis un lien direct en français et l'indexation Google du français, au prix d'un rechargement à chaque bascule. Conséquence assumée : Google n'indexe que l'anglais, et `<title>` et les métadonnées restent en anglais.
- **Le `lang` de `<html>` est la seule source de vérité**, comme la classe `dark`. Les deux langues sont écrites dans le HTML. Chaque texte traduit est une paire `<span lang="en">` / `<span lang="fr">`, rendue par le composant `T` de `lib/i18n.tsx`, et la règle `html[lang='fr'] [lang='en']` de `globals.css` masque l'autre (avec `!important`, sinon une classe comme `group-open:inline` réafficherait le texte masqué). Aucun state React de la langue, et les composants serveur le restent.
- Un script inline du `<head>` passe `lang` à `fr` avant le premier paint si `localStorage` le demande. Sinon c'est l'anglais, sans regarder la langue du navigateur.
- `LanguageToggle` bascule `lang` avec le même cercle que le thème (`revealFrom()` de `lib/reveal.ts`, partagé avec `ThemeToggle`).
- **Format des données** : un texte traduit est un `Localized` (`{ en, fr }`). Un `Text` accepte aussi une simple chaîne quand le texte est identique dans les deux langues (dates comme "2022 - 2027", noms propres). Ce que le CSS ne peut pas basculer (clés React, `alt`) utilise `english()`.
- Typographie française : espace insécable écrite `\u00a0` avant `:` `!` `?` `%` `€` dans les chaînes `fr`, sinon le retour à la ligne tombe avant la ponctuation.

### Couleurs dynamiques via `style` inline

- Les couleurs RGB dynamiques (par catégorie de projet, par entrée de frise) sont appliquées via l'attribut `style` inline et non via des classes Tailwind.
- Raison : limitation du JIT de Tailwind, qui ne peut pas générer des classes de couleur arbitraires calculées au runtime.

### Stats GitHub : thème `transparent` partout

- Décision finale (après plusieurs itérations) : utiliser le thème `transparent` de manière **identique en light et dark**, sur PC et mobile, pour toutes les stats.
- Services utilisés :
  - `github-readme-stats-fawn-mu-32.vercel.app` (GitHub Stats)
  - `github-profile-summary-cards-kappa.vercel.app` (Most Used Languages, Profile Details)
  - `streak-stats.demolab.com` (GitHub Streak)

### Git LFS : URL `media.githubusercontent.com`

- Pour les fichiers stockés en **Git LFS** (ex. le GIF du projet Gravity & Relativity), l'URL `raw.githubusercontent.com` renvoie un pointeur LFS (fichier texte de ~133 octets) et non le fichier réel.
- Solution retenue : utiliser `https://media.githubusercontent.com/media/<user>/<repo>/<branch>/<path>`.

### Favicon : fichier `app/icon.png`

- Utiliser une URL externe dans `metadata.icons` de Next.js **ne fonctionne pas** correctement.
- Solution retenue : placer le logo dans `app/icon.png`, détecté automatiquement par Next.js comme favicon.

### Centrage des cartes projets (nombre impair)

- Pour centrer correctement les cartes même en nombre impair, on utilise un conteneur **flexbox** avec `justify-center` et des cartes à largeur fixe (`w-full md:w-[calc(50%-0.5rem)]`).
- **Écarté** : `grid` avec `justify-items-center` cassait la taille des badges et décalait tout.

### Renommage de catégorie "n8n Automation" -> "Applied AI Workflows"

- Motivation : branding plus professionnel.
- Emoji associé : 🤖 (au lieu de ⚡).
- Le renommage a été fait dans TOUS les endroits : titres de section, `categoryMap` (normalizeCategoryName), `categoryShadowColors`, données du Gantt, `orderedCategories`.

### Migration "Speech Recognition" -> "Neural Networks" (session antérieure)

- La catégorie Speech Recognition a été supprimée ; le projet ASR a été intégré dans Neural Networks (couleur `#2563eb`), y compris dans le Gantt et les mappings.

### Navigation par ancres

- Le menu du header pointe vers des ancres : `#top`, `#academic-background`, `#selected-work` (libellé « Projects », depuis le 2026-12-10), `#skills`, `#hobbies`, `#github-stats`.
- Chaque section cible a un `id` et la classe `scroll-mt-20` pour compenser le header sticky.
- Le menu est masqué sur mobile (`hidden lg:flex`).
- Note : la section Professional Experience a l'`id="experience"` mais n'a pas (encore) de lien dédié dans le menu.

---

## 3. RÈGLES ET CONVENTIONS

### Conventions de code

- Composants React fonctionnels, nommés en PascalCase.
- TypeScript typé (props des composants explicitement typées).
- Styles via classes Tailwind ; couleurs dynamiques via `style` inline.
- Classes de couleur dark mode : préfixe `dark:` (ex. `dark:text-[#cdd9e5]`, `dark:bg-[#2d333b]`).
- Couleurs "streamlit" définies dans `tailwind.config.js` : `streamlit-bg`, `streamlit-secondary`, `streamlit-text`, `streamlit-accent`, `streamlit-border`.
- **Le contenu va dans `data/`, jamais en dur dans un composant.** Ajouter un projet = ajouter une entrée dans `data/projects.ts`, et les trois vues (Catégorie, Date, Gantt) se mettent à jour toutes seules.
- **Ne jamais saisir à la main une information dérivable d'une date** : ni le libellé "Mar - Apr 2026", ni l'année scolaire. C'est ce qui avait produit des divergences entre les vues.
- **Tout nouveau texte visible existe en anglais et en français** : `{ en, fr }` dans `data/`, `<T text={{ en, fr }} />` dans un composant. Un projet ajouté sans `fr` ne compile pas (`description` est un `Localized`).
- `'use client'` uniquement sur les composants qui portent vraiment un state (`ProjectsSection`, `ThemeToggle`, `LanguageToggle`). Tout le reste est serveur.
- Les couleurs qui dépendent du thème passent par des variables CSS (`--bg-light` / `--bg-dark`, classes `.themed-card` et `.themed-tag` dans `globals.css`), pas par du JS.

### Workflow Git (règle explicite de la session)

- **Branche de développement** : `claude/streamlit-portfolio-site-SBykX`. Ne jamais pousser sur une autre branche sans permission explicite.
- Créer la branche localement si elle n'existe pas.
- Commits avec messages clairs et descriptifs.
- Push : `git push -u origin claude/streamlit-portfolio-site-SBykX`.
- **Modèle de branche (confirmé le 2026-10-12 via `git ls-remote --heads origin`)** : le dépôt GitHub `Thibault-GAREL/my-portfolio` ne contient **qu'une seule branche**, `claude/streamlit-portfolio-site-SBykX`, qui est aussi la **branche par défaut**. Il n'y a ni `main` ni `master`. C'est donc cette branche qui est déployée par Vercel : chaque push ici déclenche le déploiement en production, il n'y a **rien à merger**. "Merge vers main" ne s'applique pas tant que le dépôt reste mono-branche. Ne pas créer de `main` ni changer la branche par défaut sans accord explicite de Thibault (risque de casser la connexion Vercel).
- En cas d'échec réseau uniquement : réessayer jusqu'à 4 fois avec backoff exponentiel (2s, 4s, 8s, 16s).
- Pour fetch/pull : privilégier une branche spécifique (`git fetch origin <branch>`), même logique de retry.
- Format de commit utilisé pendant la session cloud (à adapter en local) :
  - Ligne de co-auteur : `Co-Authored-By: Claude ...`
  - Lien de session : `https://claude.ai/code/session_...`
  - En local sur VS Code, ces mentions ne sont pas nécessaires ; utiliser des messages de commit standard clairs.

### Vérification

- Après une modification importante de code, lancer une vérification TypeScript : `npx tsc --noEmit -p .` (utilisé pendant la session, sans erreur).

---

## 4. PRÉFÉRENCES PERSONNELLES DE THIBAULT

- **Langue** : communication en **français**.
- **Typographie** : utiliser des tirets simples "-" et **jamais** le tiret cadratin "—". Cette règle s'applique à tout le document et à toutes les réponses.
- **Workflow attendu** : après chaque changement, committer et pousser sur la branche dédiée (Thibault s'attend à voir le travail livré, pas seulement décrit).
- **Branding** : préférence pour un rendu professionnel (ex. renommage de catégorie pour "faire plus pro", ajout du favicon Intelligence Lab).
- **Design** : goût prononcé pour le centrage, la cohérence des tailles de texte, les frises chronologiques soignées, l'adaptation light/dark et mobile.
- **Confirmation d'une version stable** : Thibault a explicitement demandé de pouvoir revenir à une version "très bien" en cas d'erreur - penser aux points de sauvegarde (commits atomiques et clairs).

---

## 5. PROBLÈMES RENCONTRÉS ET SOLUTIONS

### Projets non triés chronologiquement (vue "By Date")

- **Cause** : les tableaux `fourthYearProjects` (et autres années) étaient définis manuellement, pas dans l'ordre chronologique. Le Gantt triait correctement (fonction de tri), mais la vue "By Date" affichait dans l'ordre du tableau.
- **Solution** : réorganisation manuelle des tableaux dans l'ordre chronologique strict, pour toutes les années. Attention : le projet "Snake AI - Decision Tree" a été déplacé de la 3ème à la 4ème année (dates réelles Mar - Apr 2026).

### Stats GitHub non transparentes / invisibles en dark mode

- **Cause 1 (mobile)** : les `<picture>` avec `prefers-color-scheme` suivaient la préférence système, pas la classe `dark` du site.
- **Cause 2** : le thème `transparent` a un texte sombre, potentiellement peu lisible sur fond sombre - mais Thibault a finalement souhaité le **même thème transparent partout** (light et dark, PC et mobile), pour une apparence uniforme et cohérente entre les différentes stats.
- **Solution finale** : suppression des `<picture>` et des variantes de thème ; une seule `<img>` en thème `transparent` par stat.

### GIF Gravity & Relativity non affiché

- **Cause** : fichier en Git LFS (~12,9 Mo) ; `raw.githubusercontent.com` renvoyait le pointeur LFS.
- **Solution** : URL `media.githubusercontent.com/media/...`.

### Favicon non visible

- **Cause** : URL externe dans `metadata.icons` non fonctionnelle avec Next.js.
- **Solution** : fichier `app/icon.png` (détection automatique).

### Favicon.ico cassé (découvert et réparé le 2026-10-12)

- **Cause** : `public/favicon.ico` était un faux fichier texte de 11 octets (contenu : "placeholder"), donc un `.ico` invalide servi tel quel à `/favicon.ico`. Les navigateurs et surtout Google (qui va chercher `/favicon.ico`) ne pouvaient pas afficher l'icône - cause la plus probable de l'absence du logo dans les résultats de recherche.
- **Solution** : régénéré en vrai `.ico` multi-tailles (16/32/48) depuis `app/icon.png` via ImageMagick. `app/icon.png` reste la source unique du logo.
- **Piège** : ne pas confondre `app/icon.png` (convention Next.js, injecte `<link rel="icon">`) et `public/favicon.ico` (servi par convention d'URL, non lié automatiquement mais requis par les crawlers). Les deux doivent exister et être valides.

### Problèmes SEO signalés par Bing Webmaster Tools (corrigés le 2026-10-12)

- **Plusieurs balises `<h1>`** : la page avait deux `<h1>` (le branding du header et le titre du Hero). Correction : le branding du header est devenu un `<div>` avec les mêmes classes Tailwind, donc rendu strictement identique, et la seule `<h1>` restante est celle du Hero. Règle à garder : **une seule `<h1>` par page**, réservée au titre de contenu principal.
- **Meta description trop longue** : elle faisait ~240 caractères, raccourcie à 152 (cible 150-160). Piège de mesure : dans le HTML exporté, `&` devient `&amp;` (chaque occurrence +4 caractères), donc un `grep` sur `out/index.html` peut afficher 160 alors que le texte réel décodé fait 152.

### "Champ mainEntity manquant" dans Google Search Console (corrigé le 2026-10-29)

- **Cause** : la passe SEO du 2026-10-12 a relié le `ProfilePage` du JSON-LD à la `Person` par `about`. Google exige `mainEntity` sur un `ProfilePage`, donc l'élément était jugé invalide et exclu des résultats enrichis.
- **Solution** : `about` remplacé par `mainEntity: { '@id': '...#person' }` dans `app/layout.tsx`. La référence par `@id` vers la `Person` du même `@graph` est acceptée par Google.

### Layout des cartes cassé par `justify-items-center`

- **Cause** : `justify-items-center` sur la grille rendait les badges de taille différente et décalait tout.
- **Solution** : flexbox `justify-center` + cartes à largeur fixe.

### Badges de catégorie débordant sur mobile

- **Cause** : titre du projet et badge sur la même ligne, débordement sur petits écrans.
- **Solution** : sur mobile, empiler le badge (centré) au-dessus du titre (centré) ; sur desktop, garder titre à gauche + badge à droite. Implémenté avec `flex flex-col items-center md:flex-row ...` et `md:order-1 / md:order-2`.

### Pièges à éviter (récapitulatif)

- Ne pas utiliser `prefers-color-scheme` pour le dark mode : le site fonctionne par classe.
- Ne pas utiliser `raw.githubusercontent.com` pour des fichiers Git LFS.
- Ne pas utiliser une URL externe pour le favicon ; passer par `app/icon.png`.
- Ne pas passer de couleur dynamique par classe Tailwind ; utiliser `style` inline.
- Ne plus saisir un libellé de date ou une année scolaire à la main : les deux sont calculés depuis `start` et `end`. Le tri chronologique est fait par le code, il n'y a plus de tableau à maintenir dans l'ordre.
- Ne pas ajouter de dépendance JS pour le thème ni pour la langue : les scripts inline du `<head>` et le CSS suffisent.
- Ne pas mettre `lang="en"` ou `lang="fr"` sur un élément pour une autre raison que la traduction : la règle de `globals.css` le masquerait dans l'autre langue.

---

## 6. PROCHAINES ÉTAPES

### Actions côté Thibault (hors code) - référencement Google / Bing

Le code est prêt (sitemap, robots.txt, favicon, métadonnées, JSON-LD). Pour que Google et Microsoft (Bing) indexent vite et affichent le logo, actions **à faire par Thibault**, aucune modif de code requise :

1. **Google Search Console** (`https://search.google.com/search-console`) : la propriété existe déjà (balise de vérification `OJ2423...` présente dans `layout.tsx`). À faire : (a) "Sitemaps" -> soumettre `https://thibault-garel.vercel.app/sitemap.xml` ; (b) "Inspection de l'URL" -> saisir l'URL du site -> "Demander une indexation" (relance le crawl, pour que le favicon réparé soit repris). Délai d'affichage du favicon : quelques jours à quelques semaines, côté Google.
2. **Bing Webmaster Tools** (`https://www.bing.com/webmasters`) : créer le compte, ajouter le site, **importer depuis Google Search Console** (le plus simple) ou vérifier le domaine, puis soumettre le même sitemap. Bing alimente aussi DuckDuckGo et l'IA de Microsoft.
3. Après chaque gros changement de contenu, resoumettre l'URL dans la Search Console accélère la prise en compte (facultatif).
4. **Après chaque déploiement en production**, relancer l'analyse SEO dans Bing Webmaster Tools ("Recrawl"/relancer l'analyse) et "Demander une indexation" dans Google Search Console, pour que les corrections (h1, meta description, favicon, JSON-LD) soient reprises.

### Tâches / questions en suspens (non tranchées)

1. **Frises cliquables** : proposition faite d'ajouter des liens sur les entrées des frises (École Polytechnique, Edinburgh Napier, Intelligence Lab, etc.). Thibault n'a pas répondu. -> à clarifier / optionnel.

2. **Lien "Experience" dans le menu de navigation** : la section Professional Experience a un `id="experience"` mais n'a pas de lien dans le menu du header (le menu contient Home, Academic, Projects, Skills, Hobbies, GitHub). -> à ajouter éventuellement pour cohérence.

### Décisions tranchées récemment

- **Open Graph / partages sociaux** (2026-10-12) : on **garde la photo de profil GitHub** (`https://github.com/Thibault-GAREL.png`) en carte Twitter `summary`. Le passage en `summary_large_image` et le remplacement par le logo Intelligence Lab ont été écartés par Thibault.
- **Favicon dans les recherches** (2026-10-12) : le `favicon.ico` cassé a été réparé (voir section 5). Reste seulement l'action de réindexation côté Thibault (ci-dessus).

### Idées évoquées (possibles évolutions, discutées mais non implémentées)

- **Navigation multi-pages** : possibilité de créer des pages séparées (`app/parcours/page.tsx`, etc.) avec le composant `Link` de Next.js, plutôt que la navigation par ancres actuelle. Meilleur SEO/structure mais plus complexe. Choix actuel : navigation par ancres (one-page).
- **Stats Chess.com** : possibilité d'afficher le niveau Chess.com de Thibault comme les stats GitHub (via l'API publique Chess.com ou un widget de badge). Un widget est déjà utilisé dans la section Hobbies : `https://chess-stats-mu.vercel.app/api?username=T2G2`. Username Chess.com : `T2G2` ; profil : `https://www.chess.com/member/T2G2`. -> vérifier que le widget fonctionne bien en prod.

### Informations utiles / liens de référence

- CV : `https://www.linkedin.com/in/thibaultgarel/details/featured/` (LinkedIn Featured)
- LinkedIn : `https://www.linkedin.com/in/thibaultgarel/`
- GitHub : `https://github.com/Thibault-GAREL`
- Hugging Face : `https://huggingface.co/Thibault-GAREL`
- Google Scholar : `https://scholar.google.com.au/citations?hl=fr&user=VEBOeF4AAAAJ`
- Email : `thibault.garel@edu.ece.fr`
- Expériences LinkedIn : `https://www.linkedin.com/in/thibaultgarel/details/experience/`
- `PROJECT_DATES_REFERENCE.md` : référence des dates corrigées des projets (à consulter en cas de doute sur une date).

### Données de référence : échelle typographique (2026-09-20)

Un seul barème pour toute la page, identique sur PC et téléphone sauf mention contraire. Toute nouvelle section reprend ces niveaux plutôt que d'inventer une taille.

| Niveau | Taille | Classe Tailwind | Exemples |
|--------|--------|-----------------|----------|
| Titre du bandeau | 20 | `text-xl` | "Thibault GAREL's Portfolio" |
| Titre de la présentation | 30 | `text-3xl` | "Hi! My name is Thibault GAREL" |
| Titre de section | 24 | `text-2xl` | Academic Background, Selected Work, All Projects, Skills, Group Projects |
| Titre de catégorie | 20 | `text-xl` | Research paper, Language Models, blocs par année, Project Timeline, carte de projet de groupe |
| Sous-catégorie | 16 | `text-base` | les 6 sous-catégories de Reinforcement Learning |
| Titre de carte projet | 15 | `text-[15px]` | ProjectCard |
| Texte courant | 14 à 18 | `text-sm` à `text-lg` | descriptions 14, intro 18 |

Le texte d'intro est limité à `max-w-3xl` (768 px) pour éviter des lignes trop longues sur grand écran.

### Données de référence : palette de couleurs des catégories de projets

(constante `categoryShadowColors` dans `page.tsx`, en RGB)

- 📄 Research paper : `#FFD21E` (jaune Hugging Face, reprend la bande des vignettes du README)
- 📝 Language Models : `#c026d3` (fuchsia, ex `#6e40c9` violet jusqu'au 2026-09-20)
- 🖼️ Vision Models : `#ef4444` (le rouge des skills schema-svg et thibault-remotion)
- 🌍 World Models : `#a0522d` (terre sienne, choisie par Thibault le 2026-11-01)
- 🧠 Neural Networks : `#2563eb`
- 🎮 Reinforcement Learning, toutes sous-catégories (🌳 Decision Tree, 🧬 Genetic Algorithm, 📈 Q-Learning, 🎯 PPO, 🎮 Unity ML-Agents) et titre du groupe : `#22c55e`, le vert Decision Tree (constante `RL_GREEN` de `data/categories.ts`, unifié le 2026-09-18, avant chaque sous-catégorie avait sa nuance de vert)
- 🎮 Games : `#0891b2`
- 📊 Data Analysis : `#d97706`
- 👥 Group Projects : `#00b4c2`
- 🤖 Applied AI Workflows : `#db2777` (anciennement "n8n Automation")
- 🪐 Physics Simulation : `#0d9488`
