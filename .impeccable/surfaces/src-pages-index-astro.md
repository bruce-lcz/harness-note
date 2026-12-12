---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["content/docs/commands/goal.mdx","content/docs/compare.mdx"]
---

# Harness Note surface brief

## Scope and mode

The documentation surface covers the home page, knowledge articles, scenario guides, and platform comparison. Mode: Read. The shared frame keeps the left knowledge navigation, a central reading column, and contextual page contents or source evidence at the right.

## Job and audience

Software engineers who already write code and are new to Agent Harness engineering arrive while learning a tool or making a development decision. They need to understand what a feature does, how a specific platform and version behaves, when to use it, and how to verify a practical workflow.

## Outcome and proof

Readers can move from a concept to an applicable workflow, choose platform-specific steps, and trace claims to official documentation. Article titles, version scope, support status, source links, and check dates stay near the claim they qualify. Unexecuted examples are not presented as hands-on verification.

## Constraints and boundaries

Traditional Chinese leads; preserve command names and technical terms in English. Keep content separate from Astro/Starlight implementation. Search, code copy, Mermaid, keyboard navigation, responsive layouts, and light/dark themes must remain functional. Default to light. No account, database, chatbot, or exam flow.

## Direction contract

**THESIS:** Harness Note reads as an evidence dossier: a feature is useful only when its platform, version, behavior, and source can be read together. It refuses the generic documentation landing page made from interchangeable feature cards.

**OWN-WORLD:** Use the selected light palette: paper ground `#F6F5F0`, article white `#FFFFFF`, graphite `#26313A`, evidence blue `#3D647C`, and restrained rust `#A94E3C` for exceptional risk or discrepancy. Thin rules, compact record labels, and source entries in the margin identify the dossier; ordinary prose remains calm and generous.

**STORY:** Readers see what a feature means, notice which platforms and versions qualify, follow a sourced explanation, and continue into a scenario when they need a working sequence. Search and category navigation offer direct return paths.

**FIRST VIEWPORT:** At 1440px, a 68px masthead carries the site name, search, and theme control. Below it, the page uses a 272px knowledge rail, an 800px reading column, and a 320px context rail. A knowledge page opens with its feature label, title, one-sentence summary, platform/version scope, and first substantive section. The home page uses the same frame: a concise purpose statement and a clear “開始學習” link in the article column, with current platform scope and evidence links beside it. At 640–1151px the context rail stacks below the article; below 640px the article stays first, navigation becomes a labelled disclosure, and the article header carries the mobile table of contents while references stay at the article end.

**FORM:** Evidence Dossier, first of five presented forms; code-led build; `seed:051d7ee7c8b1d312`.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
