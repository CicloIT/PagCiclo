# Graph Report - CicloIt  (2026-10-28)

## Corpus Check
- 38 files · ~747,441 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 120 nodes · 268 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aa265dbb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TranslationContext.jsx
- useTranslation
- package.json
- ui.jsx
- devDependencies
- Nav.jsx
- Home.jsx

## God Nodes (most connected - your core abstractions)
1. `useTranslation()` - 44 edges
2. `waLink()` - 15 edges
3. `Eyebrow()` - 10 edges
4. `Reveal()` - 9 edges
5. `Tick()` - 6 edges
6. `TranslationProvider()` - 5 edges
7. `scripts` - 4 edges
8. `Cursos()` - 4 edges
9. `Home()` - 4 edges
10. `LoRaWAN()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Footer()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/Footer.jsx → src/context/TranslationContext.jsx
- `LanguageSwitcher()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/LanguageSwitcher.jsx → src/context/TranslationContext.jsx
- `Nav()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/Nav.jsx → src/context/TranslationContext.jsx
- `ImpactSection()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/jabali/ImpactSection.jsx → src/context/TranslationContext.jsx
- `JabaliNav()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/jabali/JabaliNav.jsx → src/context/TranslationContext.jsx

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "TranslationContext.jsx"
Cohesion: 0.15
Nodes (13): FeatureCard(), ImpactSection(), JabaliNav(), TABS, LanguageSwitcher(), OPTIONS, ProjectSection(), TechnologySection() (+5 more)

### Community 1 - "useTranslation"
Cohesion: 0.24
Nodes (7): Footer(), LanguageSwitcher(), Nav(), NAV_ITEMS, NAV_KEYS, ThemeToggle(), CicloMark()

### Community 2 - "package.json"
Cohesion: 0.10
Nodes (20): lucide-react, author, dependencies, lucide-react, react, react-dom, react-router-dom, description (+12 more)

### Community 3 - "ui.jsx"
Cohesion: 0.22
Nodes (15): App(), Arrow(), Eyebrow(), Reveal(), Stat(), Tick(), useReveal(), waLink() (+7 more)

### Community 4 - "devDependencies"
Cohesion: 0.15
Nodes (13): autoprefixer, devDependencies, autoprefixer, playwright, tailwindcss, @tailwindcss/vite, vite, @vitejs/plugin-react (+5 more)

### Community 5 - "Nav.jsx"
Cohesion: 0.17
Nodes (12): ResourcesSection(), VIDEO_IDS, VideoCard(), useTranslation(), Contacto(), IMAGES, Lagunita(), LagunitaContent() (+4 more)

## Knowledge Gaps
- **29 isolated node(s):** `name`, `version`, `description`, `main`, `dev` (+24 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useTranslation()` connect `Nav.jsx` to `TranslationContext.jsx`, `useTranslation`, `Home.jsx`, `ui.jsx`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _29 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TranslationContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._