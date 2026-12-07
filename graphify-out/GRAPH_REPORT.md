# Graph Report - CicloIt  (2026-12-07)

## Corpus Check
- 45 files · ~742,059 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 143 nodes · 333 edges · 9 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5fe5b0d`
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
4. `Deco()` - 10 edges
5. `Reveal()` - 9 edges
6. `Hang` - 8 edges
7. `Row()` - 8 edges
8. `Tick()` - 6 edges
9. `XMAS` - 6 edges
10. `TranslationProvider()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Footer()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/Footer.jsx → src/context/TranslationContext.jsx
- `LanguageSwitcher()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/LanguageSwitcher.jsx → src/context/TranslationContext.jsx
- `Nav()` --calls--> `useTranslation()`  [EXTRACTED]
  src/components/Nav.jsx → src/context/TranslationContext.jsx
- `Contacto()` --calls--> `useTranslation()`  [EXTRACTED]
  src/pages/Contacto.jsx → src/context/TranslationContext.jsx
- `Cursos()` --calls--> `useTranslation()`  [EXTRACTED]
  src/pages/Cursos.jsx → src/context/TranslationContext.jsx

## Import Cycles
- None detected.

## Communities (9 total, 0 thin omitted)

### Community 0 - "TranslationContext.jsx"
Cohesion: 0.12
Nodes (22): FeatureCard(), ImpactSection(), JabaliNav(), TABS, LanguageSwitcher(), OPTIONS, ProjectSection(), ResourcesSection() (+14 more)

### Community 1 - "useTranslation"
Cohesion: 0.14
Nodes (12): Footer(), LanguageSwitcher(), Nav(), NAV_ITEMS, NAV_KEYS, ThemeToggle(), CicloMark(), isXmas() (+4 more)

### Community 2 - "package.json"
Cohesion: 0.10
Nodes (20): lucide-react, author, dependencies, lucide-react, react, react-dom, react-router-dom, description (+12 more)

### Community 3 - "ui.jsx"
Cohesion: 0.18
Nodes (12): App(), waLink(), Contacto(), Cursos(), Home(), LoRaWAN(), Nosotros(), Planes() (+4 more)

### Community 4 - "devDependencies"
Cohesion: 0.15
Nodes (13): autoprefixer, devDependencies, autoprefixer, playwright, tailwindcss, @tailwindcss/vite, vite, @vitejs/plugin-react (+5 more)

### Community 5 - "Nav.jsx"
Cohesion: 0.34
Nodes (10): Arrow(), Eyebrow(), Reveal(), Stat(), Tick(), useReveal(), Deco(), Hang (+2 more)

### Community 10 - "Home.jsx"
Cohesion: 0.12
Nodes (7): Gift(), Hat(), BULBS, COLORS, GARLANDS, Tree(), JSON_LD

## Knowledge Gaps
- **34 isolated node(s):** `name`, `version`, `description`, `main`, `dev` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useTranslation()` connect `TranslationContext.jsx` to `useTranslation`, `Home.jsx`, `ui.jsx`, `Nav.jsx`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TranslationContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Should `useTranslation` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `Home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._