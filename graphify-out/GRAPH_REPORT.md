# Graph Report - CicloIt  (2026-12-07)

## Corpus Check
- 43 files · ~741,222 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 132 nodes · 288 edges · 13 communities (10 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75b71da6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TranslationContext.jsx
- useTranslation
- package.json
- ui.jsx
- devDependencies
- Nav.jsx
- Lagunita.jsx
- TranslationContext.jsx
- Home.jsx
- ProjectSection.jsx
- LanguageSwitcher.jsx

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
- `LagunitaContent()` --calls--> `useTranslation()`  [EXTRACTED]
  src/pages/Lagunita.jsx → src/context/TranslationContext.jsx
- `LangSwitch()` --calls--> `useTranslation()`  [EXTRACTED]
  src/pages/Lagunita.jsx → src/context/TranslationContext.jsx
- `Footer()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/Footer.jsx → src/context/TranslationContext.jsx
- `LanguageSwitcher()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/LanguageSwitcher.jsx → src/context/TranslationContext.jsx
- `Nav()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/Nav.jsx → src/context/TranslationContext.jsx

## Import Cycles
- None detected.

## Communities (13 total, 3 thin omitted)

### Community 0 - "TranslationContext.jsx"
Cohesion: 0.32
Nodes (4): JabaliNav(), TABS, TechnologySection(), Jabali()

### Community 1 - "useTranslation"
Cohesion: 0.11
Nodes (13): Footer(), LanguageSwitcher(), Nav(), NAV_ITEMS, NAV_KEYS, ThemeToggle(), CicloMark(), Hat() (+5 more)

### Community 2 - "package.json"
Cohesion: 0.10
Nodes (20): lucide-react, author, dependencies, lucide-react, react, react-dom, react-router-dom, description (+12 more)

### Community 3 - "ui.jsx"
Cohesion: 0.18
Nodes (17): App(), Arrow(), Eyebrow(), Reveal(), Stat(), Tick(), useReveal(), waLink() (+9 more)

### Community 4 - "devDependencies"
Cohesion: 0.15
Nodes (13): autoprefixer, devDependencies, autoprefixer, playwright, tailwindcss, @tailwindcss/vite, vite, @vitejs/plugin-react (+5 more)

### Community 5 - "Nav.jsx"
Cohesion: 0.43
Nodes (5): ImpactSection(), ResourcesSection(), VIDEO_IDS, VideoCard(), useTranslation()

### Community 8 - "Lagunita.jsx"
Cohesion: 0.33
Nodes (5): IMAGES, Lagunita(), LagunitaContent(), LangSwitch(), OPTIONS

### Community 9 - "TranslationContext.jsx"
Cohesion: 0.50
Nodes (4): getNestedValue(), TranslationContext, TranslationProvider(), translations

## Knowledge Gaps
- **31 isolated node(s):** `name`, `version`, `description`, `main`, `dev` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useTranslation()` connect `Nav.jsx` to `TranslationContext.jsx`, `useTranslation`, `ui.jsx`, `Lagunita.jsx`, `TranslationContext.jsx`, `Home.jsx`, `ProjectSection.jsx`, `LanguageSwitcher.jsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useTranslation` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._