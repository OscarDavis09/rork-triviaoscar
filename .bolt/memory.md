# Project memory

## Product intent & audience

- Workspace contains two web apps — `triviaoscar-web` (trivia game site) and `oscar-interactive` (editorial/interactive site) — plus an iOS app, all in a single root folder.
- `oscar-interactive` is the active focus: it hosts editorial pieces (e.g. a UK banks article with real FY2025 figures) as highly interactive long-form pages with embedded mini-games/visual tools.
- Site has been rebranded: "Oscar Interactive" → **Interactive Education**, and the home hero "Oscar's Projects" → **Project Centre**. "Oscar's Trivia" and the "Oscar the owl" mascot remain unchanged.

## Brand personality & voice

- Playful-but-substantive editorial tone: real data presented through games ("Play the numbers" section heading), with explanations after each interaction.

## Visual design & UX direction

- Interactive components must match the page's existing design system (user values visual consistency).
- Established pattern on the banks article: data-driven widgets using real figures from the article — a what-if "slidy" tool, a quiz with per-answer explanations and score, a "which bank tops the metric" guessing game with reveal bars, a "£1 of income" splitter, and a branching multi-quarter simulation game with a final verdict.
- Prefer 4–6 rounds per game; instant feedback after each answer/choice.

## Decisions, constraints & rationale

- When a change request is ambiguous between the two web apps, ask which site it applies to (recent requests have been `oscar-interactive`, so infer that first).
- Games must use the real figures from the article's data files rather than invented numbers.
- Run type checks after wiring in new components.
- Rebrand scope was site name + projects title only; leave mascot and trivia branding intact.
- SEO surfaces (page titles, descriptions, structured data/organization name, `llms.txt`, footer, hidden editor page, header on all pages) must stay in sync with any name change.
- **Preview/infra fix (resolved):** "No preview available" was caused by the workspace root lacking a package file — preview tooling failed with "could not read package.json" when installing/starting from root. Fixed by adding a root package file that launches the `oscar-interactive` (Interactive Education) dev server, the primary app. Site code was verified untouched (type check + production build pass). If the preview fails again after reload, suspect the platform, not project files.
- `oscar-interactive` is confirmed as the primary app for preview purposes.

## Open questions & assumptions

- Whether the user wants the interactive-game pattern applied to other articles/pages.
- Whether further rebranding (e.g. domain, repo names, trivia site naming) is desired to match the new "Interactive Education" / "Project Centre" identity.
- Scope of `triviaoscar-web` and the iOS app in the user's plans remains unclear.