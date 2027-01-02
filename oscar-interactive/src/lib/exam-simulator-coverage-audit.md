# Exam Paper Practice — catalogue coverage and outstanding gaps

Last audited: 2 January 2027 (updated for WJEC GCSE History 3100QS/3130QS and OCR/AQA/Pearson Edexcel A-level History, Religious Studies and Politics)  
Scope: student-facing GCSE and A-level full mock catalogue in `exam-simulator-mock-papers.ts` and `exam-simulator-alevel-catalogue.ts`.

This is an implementation inventory, not a claim that every specification in the UK is already represented. A subject being listed means at least one mock component is registered; it does **not** prove that every topic, tier, optional route, paper, practical assessment or assessment objective is complete. Each subject still needs specification-level content verification.

## GCSE catalogue currently registered

| Board | Registered subjects/specifications |
|---|---|
| AQA | Combined Science: Trilogy 8464 (six papers, Foundation and Higher), Combined Science: Synergy 8465 (four papers at Foundation and Higher), History 8145, Religious Studies A 8062, Religious Studies B 8063, Biology, Chemistry, Physics, Mathematics, English Language, English Literature, Business, Economics, Geography, Sociology, Psychology, Computer Science |
| Pearson Edexcel | Combined Science 1SC0, History 1HI0, Geography A, Religious Studies A 1RA0 and B 1RB0, English Language, English Literature, Mathematics, Business, Biology, Chemistry, Physics |
| OCR | Combined Science A Gateway J250 (six papers at Foundation and Higher), Combined Science B Twenty First Century J260 (four papers at each tier), Business, Economics J205, History A J410, Mathematics, Computer Science, English Language, English Literature, Biology A/B, Chemistry A/B, Physics A/B, Geography A/B, Religious Studies J625 and J125 Short Course |
| CCEA | Mathematics, English Language (interim coverage), English Literature, Biology, Chemistry, Physics, Business, Geography, History 4010, Religious Studies 3150 (Units 1 and 3 written exams), Religious Studies 4610 |
| Eduqas | History C100QS, Religious Studies C120 Route A, C120 Route B and C125 Short Course, Geography A C111QS, Geography B C112QS, Mathematics, English Language, English Literature, Business, Computer Science, Combined Science |
| WJEC | History 3130QS (Made for Wales; written Units 1 and 3 only), Mathematics and Numeracy (Double Award), Geography 3140QS (Made for Wales), Biology, Chemistry, Physics, English Language and Literature, Business, Religious Studies 3150 (2025 written Units 1 and 3) |

## A-level catalogue currently registered

| Board | Registered subjects/specifications |
|---|---|
| AQA | Mathematics, Psychology, Sociology, Biology, Chemistry, Physics, English Language, English Literature, Business, Economics, Geography, History 7042 (11 breadth and 19 depth options; Component 3 is NEA), Religious Studies 7062 (both components; five faith options), Politics 7152 (all three papers) |
| Pearson Edexcel | Economics, Psychology, Mathematics, Biology, Chemistry, Physics, English Language, English Literature, Business, Geography, Politics 9PL0, History 9HI0 (all eight Paper 1 routes, 16 Paper 2 options and 16 Paper 3 options) |
| OCR | History A H505 (13 British, 24 non-British and 21 thematic options), Computer Science H446, Economics, Sociology, Mathematics A H240 and Mathematics B H640, Biology, Chemistry, Physics, English Language, English Literature, Business, Geography |
| WJEC | History 1100QS (8 Unit 1, 8 Unit 2/4 and 10 Unit 3 options; Unit 5 NEA), Mathematics, Biology, Chemistry, Physics, English Language, English Literature, Business, Sociology |
| Eduqas | Biology, Chemistry, Physics, English Language, Business, Sociology |
| CCEA | History 2019 (5 AS1, 6 AS2 options with all three two-question pairings, 5 A2 1 and 4 A2 2 options), Mathematics, Physics, Biology, Chemistry, Business, Economics |

## Highest-priority GCSE gaps

These are priorities for additional full-paper coverage, not an exhaustive list of every qualification each board offers.

1. **Combined Science** — AQA Trilogy 8464 is now registered with all six papers at Foundation and Higher tier. AQA Synergy 8465 and Pearson Edexcel Combined Science 1SC0 are now registered. Both still require the specification-level content audit below, including confirmation of practical coverage, tier-specific content and question structure. Separate Biology/Chemistry/Physics mocks do not replace combined-science papers: combined courses have their own specification mapping, practical coverage and paper structures.
2. **History and Religious Studies** — GCSE History mocks are registered for AQA 8145, Pearson Edexcel 1HI0, OCR History A J410 and History B J411, CCEA 4010, Eduqas C100QS and both WJEC specifications: legacy 3100QS (all four Unit 1 options, all four Unit 2 options and all four Unit 3 options; final full assessment summer 2027) and Made-for-Wales 3130QS (all six options in written Units 1 and 3; first award 2028). The two WJEC specifications have different content and paper structures and must not be conflated. Religious Studies is represented across AQA 8062/8063, Pearson Edexcel 1RA0/1RB0, OCR J625/J125, CCEA 4610, Eduqas C120 Routes A/B and C125 Short Course, and WJEC 3150 Units 1 and 3. Every registered RS specification still needs a topic-level content audit. Pearson Edexcel 1RB0 includes all three Areas of Study and seven religion options; the simulator explains its two-of-three and different-religion entry rules. Legacy WJEC History 3100QS Unit 4 and Made-for-Wales History 3130QS Units 2 and 4, plus WJEC RS Units 2 and 4, are NEA components and must not be represented as timed written papers. **Source-quality improvement merged in PR #228:** all 48 Unit 1–3 source entries across the twelve legacy 3100QS route options were replaced with substantial original constructed extracts or detailed visual reconstructions, with separate quality tests requiring four substantial constructed sources per route. This improves source-analysis material but does not certify complete topic-by-topic coverage or replace an independent historical accuracy review.
3. **Computer Science and Psychology variants** — OCR and Eduqas Computer Science are registered; Pearson Edexcel and CCEA Computer Science remain gaps, as do additional psychology specifications such as OCR J203 and other boards' relevant specifications.
4. **WJEC/Eduqas and CCEA breadth** — extend beyond the currently registered core subjects into the relevant Geography/History/RS, languages, humanities and vocationally adjacent GCSE subjects where the board offers them.
5. **English Language quality** — CCEA English Language is explicitly interim coverage and needs a full specification/assessment audit before it is described as complete.
6. **AQA GCSE tier integrity (confirmed catalogue defect)** — AQA Biology 8461, Chemistry 8462, Physics 8463 and Mathematics 8300 are tiered qualifications, but their standalone paper blueprints in `exam-simulator-mock-papers.ts` currently declare `tier: "Not applicable"`. This affects both papers for each science (six paper blueprints) and all three Mathematics papers (three paper blueprints). The official AQA specifications confirm Foundation and Higher entry routes; the 2027 entry-code booklet also distinguishes the tier-specific entries. These nine blueprints must not be presented as complete tier-aware mocks. **Mitigation now merged:** full-mock selection requires an exact Foundation/Higher match for tiered GCSE subjects (PR #216), the cards show the selected tier rather than the inaccurate “Mixed difficulty” label (PR #218), and regression tests assert that these nine AQA blueprints remain unavailable for either tier until replaced. This prevents misrepresentation but does not complete the qualifications. Still required: author genuinely tier-appropriate Foundation and Higher question sets, validate each paper's specification coverage, marks, timing and calculator rules, and only then register them as available. Do not simply duplicate the same questions under both tier labels. Official references: AQA Biology 8461 specification-at-a-glance; Chemistry 8462; Physics 8463; Mathematics 8300; AQA 2026/27 entry codes.

## Highest-priority A-level gaps

1. **Computer Science** — AQA 7517, OCR H446 and Eduqas A500QS are now registered with both written papers; outstanding gaps include other board specifications where offered.
2. **History, Politics and Religious Studies** — AQA A-level History 7042 written Components 1 and 2 are registered across all 11 breadth and 19 depth options. OCR A-level History A H505 is registered across all 13 British, 24 non-British and 21 thematic options; its mandatory Y100 3,000–4,000-word NEA is not a timed mock. AQA Politics 7152 and Pearson Edexcel Politics 9PL0 are registered. Pearson Edexcel A-level History 9HI0 is now registered across all eight Paper 1 routes, 16 Paper 2 options and 16 Paper 3 options, with route compatibility recorded; its 9HI0/04 coursework NEA is excluded from timed mocks. WJEC A-level History 1100QS is registered across all eight Unit 1 options, eight depth-study options for Units 2/4 and ten Unit 3 breadth options; Unit 5 is a separate NEA. WJEC GCE Economics 2520/1520 is registered across all four written units (55, 80, 80 and 90 marks respectively); Unit 1 has 15 five-option A–E MCQs plus structured questions, Unit 2 has two compulsory data-response studies, Unit 3 has five short-case-study questions plus five questions on a larger Singapore/CPTPP study, and Unit 4 retains its three-section choice structure with one 30-mark option per section. The AS/A-level weighting is 15%, 25%, 30% and 30%. This is a paper-structure registration; the full specification-amplification audit and broader practice-bank coverage remain outstanding. CCEA GCE History 2019 is registered across all 20 syllabus options (5 AS 1, 6 AS 2, 5 A2 1 and 4 A2 2), represented by 32 mock routes including all three complete AS 2 pairings per option. The AS 2 Option 3/A2 1 Option 2 Ireland combination restriction is recorded. PR #237 corrects the A2 2 two-source structure and strengthens constructed source/interpretation material; topic-by-topic amplification coverage remains a separate audit task. WJEC 1100QS is the published Welsh GCE History route; no separate Eduqas-branded GCE History specification was identified, so Eduqas is not counted as an unfilled History-board gap. Religious Studies still needs wider A-level board coverage. Source-quality improvements: PR #231 expands OCR H505's 13 British enquiry and 21 thematic interpretation routes; PR #233 strengthens constructed source and interpretation extracts for all eight WJEC depth-study options. PR #228 strengthened the separate legacy WJEC GCSE 3100QS source set.
3. **Further Mathematics** — especially Pearson Edexcel and AQA specifications; do not treat ordinary Mathematics as equivalent.
4. **WJEC Psychology** — the 1290/2290 suite is registered in this branch across all four written units, five Unit 1 classic-study variants, five Unit 2 debate variants, all 20 three-from-six Unit 3 behaviour routes and the current 2027 Unit 4 personal-investigation context. This is a first full-paper coverage pass; detailed amplification mapping and broader practice-bank coverage remain outstanding.
5. **Eduqas Mathematics** — remains outstanding. Eduqas A-level Geography A110QS is registered across the three written components; Component 4 is an 80-mark independent-investigation NEA worth 20% and is excluded from timed mock selection. Eduqas A-level Economics A520QS is registered in this branch across all three written components: 20 five-option MCQs plus structured questions, two compulsory 40-mark data responses, and three 30-mark essay choices. Detailed topic-by-topic amplification mapping remains outstanding for both subjects.
6. **CCEA English, Geography, Psychology and Sociology** — significant subject gaps remain in the current CCEA A-level catalogue.

## Specification-level audit still required

For every registered specification, check all of the following against the current official specification and assessment materials before calling it complete:

- Every compulsory paper/unit and current assessment series structure.
- Exact paper/component duration, raw marks, weighting and any scaling.
- Optional routes and choice rules, including equal-mark alternative bundles.
- Tier, calculator and formula-sheet rules where applicable.
- All mandatory topics, sub-topics, practical skills, fieldwork and synoptic content.
- Command words, question types, source/resource booklet use and authentic section structure.
- Question-level tariffs, SPaG allocation and exact numerical answer guidance.
- Whether any component is non-exam assessment, internally marked, externally marked or annually refreshed.
- Written-response guidance must remain clearly labelled as indicative student guidance unless it is a validated mark scheme; the current simulator does not provide examiner-grade AI marking.

## Important qualification-specific caveats

- **WJEC GCSE Geography 3140QS** is the Qualifications Wales-approved Made for Wales specification (first award 2027) and is not available to centres in England. Its Unit 2 and Unit 4 mocks are original NEA practice, not the annual secure WJEC assessment packs.
- **Eduqas GCSE Geography A/B** are separate specifications and must remain distinct. Geography A optional themes are implemented as mutually exclusive complete routes.
- **OCR GCSE Geography A J383 and B J384** are separate specifications; their components must not be conflated.
- **AQA A-level Geography 7037** has two written papers plus a separately assessed NEA; the NEA is not a third timed written paper.
- A catalogue entry alone is not evidence that all content is present. The cross-catalogue integrity suite checks structural registration, marks, metadata and MCQ key validity; it cannot establish full semantic/specification fidelity.

## Release standard

Do not mark a specification as complete merely because a build or structural test passes. A release-ready subject needs a reviewed coverage matrix against the current specification, independent verification of numerical answer keys and option routes, and regression tests for the complete paper set. Where the official board changes its specification or assessment materials, the audit must be refreshed before the affected mocks are presented as current.
