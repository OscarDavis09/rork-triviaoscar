# Project memory

## Product intent & audience

- Workspace contains two web apps — `triviaoscar-web` (trivia game site) and `oscar-interactive` (editorial/interactive site) — plus an iOS app.
- Recent work confirms `oscar-interactive` is an active focus: it hosts editorial pieces ("Small banks, big questions", a UK banks article with real FY2025 figures).
- User wants long-form article pages to be highly interactive, with multiple mini-games/visual tools embedded alongside the text, not just static prose.

## Brand personality & voice

- Playful-but-substantive editorial tone: real data presented through games ("Play the numbers" section heading) with explanations after each interaction.

## Visual design & UX direction

- Interactive components must match the page's existing design system (user values visual consistency; new games were styled to match).
- Established pattern on the banks article: data-driven interactive widgets using real figures from the article — a what-if "slidy" tool, a quiz with per-answer explanations and score, a "which bank tops the metric" guessing game with reveal bars, a "£1 of income" splitter, and a branching multi-quarter simulation game with a final verdict.
- Prefer 4–6 rounds per game; instant feedback after each answer/choice.

## Decisions, constraints & rationale

- When a change request is ambiguous between the two web apps, ask which site it applies to (recent requests have been `oscar-interactive`, so infer that first).
- Games must use the real figures from the article's data files rather than invented numbers.
- Run type checks after wiring in new components.

## Open questions & assumptions

- Assumed `oscar-interactive` is now the primary app; unconfirmed for `triviaoscar-web` and the iOS app's scope.
- Whether the user wants this interactive-game pattern applied to other articles/pages on the site.