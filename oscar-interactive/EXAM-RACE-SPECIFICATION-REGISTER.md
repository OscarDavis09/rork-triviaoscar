# Exam Race specification register

Last reviewed: 1 January 2027

This register records qualification availability evidence for the Exam Race catalogue. A confirmed specification code does **not** mean its question bank is complete or ready to play. Every bank still needs its own specification-content map, 100 original questions, answer/explanation review and automated validation.

## AQA

The AQA qualifications directory lists the GCSE and A-level qualifications represented in the catalogue.

Source: https://www.aqa.org.uk/qualifications

| Qualification | Subject | Specification code(s) |
|---|---|---|
| GCSE | Maths | 8300 |
| GCSE | English Language | 8700 |

**GCSE English Language bank:** `src/lib/aqa-gcse-english-language-8700-spec.ts` records the current AQA 8700 assessment structure, reading/writing allocations, unseen source periods and spoken-language endorsement. `src/lib/aqa-gcse-english-language-8700.ts` now contains 100 original skills-practice questions across 40 families, using newly written micro-extracts and AO1–AO6 practice plus spoken-language endorsement knowledge. It is connected to Exam Race. Automated checks pass for 100 unique questions, 40 skill families, distinct options and worked examples. Extended writing and full source-based exam practice still need separate assessment formats.
| GCSE | English Literature | 8702 |
| GCSE | Biology | 8461 |
| GCSE | Chemistry | 8462 |
| GCSE | Physics | 8463 |
| A-level | Maths | 7357 |
| A-level | English Language | 7702 |
| A-level | English Literature | 7712, 7717 (A and B routes) |
| A-level | Biology | 7402 |
| A-level | Chemistry | 7405 |
| A-level | Physics | 7408 |

## OCR

OCR's current subject qualification pages list the following GCSE and A-level qualifications. Some subjects have multiple specifications; those routes must remain distinct when writing and checking questions.

Sources:
- Mathematics: https://www.ocr.org.uk/subjects/mathematics/
- English: https://www.ocr.org.uk/subjects/english/
- Science: https://www.ocr.org.uk/subjects/science/

| Qualification | Subject | Specification code(s) |
|---|---|---|
| GCSE | Maths | J560 |
| GCSE | English Language | J351 |
| GCSE | English Language | J351 |
| GCSE | English Literature | J352 |
| GCSE | Biology | J247, J257 (A and B routes) |
| GCSE | Chemistry | J248, J258 (A and B routes) |
| GCSE | Physics | J249, J259 (A and B routes) |
| A-level | Maths | H240, H640 (Mathematics A and B/MEI routes) |
| A-level | English Language | H470 |
| A-level | English Literature | H472 |
| A-level | Biology | H420, H422 (A and B routes) |
| A-level | Chemistry | H432, H433 (A and B routes) |
| A-level | Physics | H556, H557 (A and B routes) |

**GCSE Maths bank:** `src/lib/ocr-gcse-maths-j560-spec.ts` records OCR's twelve topic areas, cumulative Foundation/Higher structure, three 100-mark 90-minute papers per tier, and official topic weightings. `src/lib/ocr-gcse-maths-j560.ts` now contains 100 OCR-specific questions across 40 families, with 85 Foundation and 15 Higher questions (sampled proportionally from the larger draft set). The bank is connected to Exam Race; automated uniqueness, answer-option and worked-example checks are running. A full subject-expert review remains necessary before describing the content as editorially final.

## Pearson Edexcel

**GCSE English Language bank:** `src/lib/ocr-gcse-english-language-j351-spec.ts` records OCR's two 80-mark, two-hour papers, non-fiction versus literary-prose reading, writing tasks, spoken-language endorsement, AO weightings and June 2026 paper-layout changes. `src/lib/ocr-gcse-english-language-j351.ts` now contains 100 original questions across 40 skill families, with non-fiction, literary-prose, writing and spoken-language practice. Automated verification is pending; extended writing responses and full source-based paper simulation still need separate assessment formats.

Official Pearson qualification and entry-code sources confirm these GCSE and A-level routes. Biology has two distinct A-level specifications (Biology A / Salters-Nuffield and Biology B), which must not be mixed in one bank.

Sources:
- GCSE qualifications directory: https://qualifications.pearson.com/en/qualifications/edexcel-gcses.html
- GCSE sciences specifications: https://qualifications.pearson.com/en/qualifications/edexcel-gcses/sciences-2016.html
- A-level qualifications directory: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels.html
- A-level entry codes: https://qualifications.pearson.com/en/support/support-for-you/exam-officers-administrators/entries-information-manual.html?CourseCode=UK&QualFamily=A+Level+and+AS+Level&subject=Chemistry

| Qualification | Subject | Specification code(s) |
|---|---|---|
| GCSE | Maths | 1MA1 |

**Question-bank progress:** Pearson GCSE Maths 1MA1 now has an initial 100-record bank in `src/lib/gcse-maths-pearson-1ma1.ts`, split across all six specification content areas. Automated integrity tests are being used to catch repeated stems, invalid options and metadata issues before the bank is treated as release-ready. The current generator uses 40 question families with 10 parameter variations each. Automated checks cover 100 unique stems, four distinct options per question, answer-position balance, tier metadata and one worked example from every family. This is an initial bank build, not a substitute for a full subject-expert review.
| GCSE | English Language | 1EN0 and 1EN2 (English Language 2.0) |

**Pearson GCSE English Language 1EN0:** `src/lib/pearson-gcse-english-language-1en0-spec.ts` records the two-paper structure (40% fiction and imaginative writing; 60% non-fiction and transactional writing), question mark allocations, AO weightings and separate spoken-language endorsement. `src/lib/pearson-gcse-english-language-1en0.ts` now contains 100 original questions across 40 families, covering 19th-century fiction, imaginative writing, linked non-fiction, transactional forms and spoken-language knowledge. Automated checks pass for uniqueness, answer options, worked examples and the common bank-readiness gate. Pearson 1EN2 is a distinct route and must be audited separately rather than combined with 1EN0.
| GCSE | English Literature | 1ET0 |
| GCSE | Biology | 1BI0 |
| GCSE | Chemistry | 1CH0 |
| GCSE | Physics | 1PH0 |
| A-level | Maths | 9MA0 |
| A-level | English Language | 9EN0 |
| A-level | English Literature | 9ET0 |
| A-level | Biology | 9BN0 (Biology A / Salters-Nuffield), 9BI0 (Biology B) |
| A-level | Chemistry | 9CH0 |
| A-level | Physics | 9PH0 |

## WJEC (Wales)

The following WJEC A-level specifications and separate-science GCSEs are confirmed from WJEC's qualification pages. The GCSE science specifications were updated for teaching from September 2026, so question writing must use the updated versions, not legacy content.

Sources:
- GCSE Biology: https://www.wjec.co.uk/qualifications/biology-gcse/
- GCSE Chemistry: https://www.wjec.co.uk/qualifications/chemistry-gcse
- GCSE Physics: https://www.wjec.co.uk/qualifications/physics-gcse/
- A-level Mathematics: https://www.wjec.co.uk/qualifications/mathematics-aas-level
- A-level Biology: https://www.wjec.co.uk/qualifications/biology-asa-level/
- A-level Chemistry: https://www.wjec.co.uk/qualifications/chemistry-asa-level/
- A-level Physics: https://www.wjec.co.uk/qualifications/physics-asa-level/
- A-level English Language: https://www.wjec.co.uk/qualifications/english-language-asa-level/
- A-level English Literature: https://www.wjec.co.uk/qualifications/english-literature-asa-level/

| Qualification | Subject | Specification code(s) |
|---|---|---|
| GCSE | Maths and Numeracy | 3320QD (Double Award) |
| GCSE | Biology | 3400QS |
| GCSE | Chemistry | 3410QS |
| GCSE | Physics | 3420QS |
| A-level | Maths | 1300QS |
| A-level | English Language | 1700QS |
| A-level | English Literature | 1720QS |
| A-level | Biology | 1400QS |
| A-level | Chemistry | 1410QS |
| A-level | Physics | 1420QS |

**Important WJEC qualification transition:** standalone GCSE English Language (3700QS) and English Literature (3720QS) are legacy qualifications; new Year 10 cohorts from September 2025 move to GCSE English Language and Literature (3750QS single award / 3750QD double award). Cohorts from September 2026 have a further version (3755QS / 3755QD). The catalogue does not count those combined qualifications as two separate subject specifications: English Language and English Literature question banks need to be mapped to the appropriate strand and cohort version. Legacy GCSE Maths (3300QS / 3310QS) is also being replaced by GCSE Mathematics and Numeracy (3320QD, Double Award), which is now recorded under the Maths selection. The question bank must cover the correct Mathematics and Numeracy scope rather than assuming it is identical to the legacy Maths course.

## Eduqas

Eduqas GCSE and A-level routes are listed separately from WJEC's Wales qualifications. The verified subject/specification codes below are drawn from the Eduqas qualification pages.

Sources:
- GCSE Mathematics: https://www.wjec.co.uk/ed/qualifications/mathematics-gcse/
- GCSE English Language: https://www.wjec.co.uk/ed/qualifications/english-language-gcse/
- GCSE English Literature: https://www.wjec.co.uk/ed/qualifications/english-literature-gcse/
- A-level Biology: https://www.wjec.co.uk/ed/qualifications/biology-asa-level/
- A-level Chemistry: https://www.wjec.co.uk/ed/qualifications/chemistry-asa-level/
- A-level Physics: https://www.wjec.co.uk/ed/qualifications/physics-asa-level/
- A-level English Language: https://www.wjec.co.uk/ed/qualifications/english-language-asa-level/
- A-level English Literature: https://www.wjec.co.uk/ed/qualifications/english-literature-asa-level/

| Qualification | Subject | Specification code(s) |
|---|---|---|
| GCSE | Maths | C300QS |
| GCSE | English Language | C700QS |
| GCSE | English Literature | C720QS |
| A-level | English Language | A700QS |
| A-level | English Literature | A720QS |
| A-level | Biology | A400QS |
| A-level | Chemistry | A410QS |
| A-level | Physics | A420QS |

The current Eduqas qualification catalogue review found no separate Eduqas GCSE Biology, Chemistry or Physics qualifications, and no Eduqas A-level Mathematics qualification. These four routes are recorded as **not offered** in the machine-readable catalogue, rather than being confused with routes that exist but still need specification-code verification. Do not borrow WJEC or another board's specification.

## CCEA (Northern Ireland)

CCEA's official qualification directories and past-paper index confirm that the following subjects are offered in the relevant qualification families. This establishes subject availability, but the exact current specification codes and version documents still need to be checked before any CCEA bank is marked specification-confirmed.

Official sources:
- GCSE qualification directory: https://ccea.org.uk/key-stage-4/gcse
- GCE qualification directory: https://ccea.org.uk/post-16/gce
- CCEA past papers A–Z: https://apps.ccea.org.uk/pastpapers/

| Qualification | Subject | Availability evidence | Specification code |
|---|---|---|---|
| GCSE | Maths | Listed by CCEA; GCSE Mathematics past papers from September 2017 | Awaiting direct specification verification |
| GCSE | English Language | Listed by CCEA; GCSE papers from September 2017 | Awaiting direct specification verification |
| GCSE | English Literature | Listed by CCEA; GCSE papers from September 2017 | Awaiting direct specification verification |
| GCSE | Biology | Listed by CCEA; GCSE papers from September 2017 | Awaiting direct specification verification |
| GCSE | Chemistry | Listed by CCEA; GCSE papers from September 2017 | Awaiting direct specification verification |
| GCSE | Physics | Listed by CCEA; GCSE papers from September 2017 | Awaiting direct specification verification |
| A-level | Maths | Listed by CCEA; GCE Mathematics papers from September 2018 | Awaiting direct specification verification |
| A-level | English Language | Not listed in CCEA's current GCE subject directory or past-paper index | Not currently evidenced |
| A-level | English Literature | Listed by CCEA; GCE papers from September 2016 | Awaiting direct specification verification |
| A-level | Biology | Listed by CCEA; GCE papers from September 2016 | Awaiting direct specification verification |
| A-level | Chemistry | Listed by CCEA; GCE papers from September 2016 | Awaiting direct specification verification |
| A-level | Physics | Listed by CCEA; GCE papers from September 2016 | Awaiting direct specification verification |

CCEA's subject directory and past-paper index confirm which subject/qualification routes exist, but they do not expose the specification codes in the indexed content available for this review. No CCEA code has therefore been guessed or added to the machine-readable catalogue. The A-level English Language combination remains unconfirmed and should not be treated as a valid CCEA bank until CCEA provides evidence of a current qualification.


## Release rule

A combination remains unavailable for board-specific play until:
1. The current qualification and exact specification route are confirmed.
2. Its topic/subtopic map is checked against the published specification.
3. The bank contains 100 distinct, original questions with four unique options, a correct answer and a useful explanation.
4. Coverage, answer correctness, duplication, metadata and difficulty are checked.
5. The automated tests and production build pass.


## Pearson Edexcel GCSE Chemistry 1CH0

- Specification: Pearson Edexcel GCSE Chemistry 1CH0, Issue 4 (March 2024).
- Official structure: two papers; Topic 1 is common to both, Topics 2–5 are assessed on Paper 1, and Topics 6–9 on Paper 2.
- The 100-question bank is split across atomic structure/bonding/calculations, mixtures and separation, acids and electrolysis, periodic trends, rates and energy changes, extracting metals and equilibria, fuels and Earth science, and separate-chemistry analysis/core practicals.
- The bank is connected to the Pearson Edexcel GCSE Chemistry selector and gated by the 100-question readiness check.
- Source: Pearson official specification, Issue 4, March 2024: https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-chemistry-spec.pdf


## Pearson Edexcel GCSE Physics 1PH0

- Specification: Pearson Edexcel GCSE Physics 1PH0, Issue 4 (March 2024).
- Paper 1 covers Topics 1–7; Paper 2 covers Topic 1 and Topics 8–15.
- The 100-question bank samples across all 15 numbered specification topics, including motion, energy, waves, radioactivity, astronomy, circuits, static electricity, magnetism, induction, particle model and forces.
- The bank is connected to the Pearson Edexcel GCSE Physics selector and gated by the 100-question readiness check.
- Source: Pearson official specification, Issue 4, March 2024: https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-physics-spec.pdf


## Pearson Edexcel GCSE English Literature 1ET0

- Specification: Pearson Edexcel GCSE English Literature 1ET0, Issue 2 (June 2019).
- Component 1 covers Shakespeare and post-1914 literature; Component 2 covers a 19th-century novel and poetry since 1789, including anthology and unseen-poetry comparison.
- The 100-question bank focuses on language, form, structure, character, setting, dramatic methods, poetic form, comparison, context and assessment objectives. It is text-independent practice; it does not replace revision of the set text selected by a student's centre.
- The bank is connected to the Pearson Edexcel GCSE English Literature selector and gated by the 100-question readiness check.
- Source: Pearson official specification: https://qualifications.pearson.com/content/dam/pdf/GCSE/English%20Literature/2015/specification-and-sample-assesment/9781446914359_GCSE_2015_L12_Englit.pdf


**Pearson GCSE English Language 2.0 (1EN2):** this is a separate Pearson qualification, not a replacement for 1EN0. Its 100-question bank is connected through a specification selector so students can choose 1EN0 or 1EN2 explicitly. The 1EN2 bank covers Paper 1 non-fiction reading and transactional writing, Paper 2 contemporary fiction and literary non-fiction, imaginative writing, and spoken-language knowledge. Seen-question history is stored separately for the two specification codes. Source: Pearson official 1EN2 Issue 3 (October 2025): https://qualifications.pearson.com/content/dam/pdf/GCSE/English%20Language/2021/specification-and-sample-assessment/9781446966709-gcse-2021-l12-eng-lang-2-0.pdf


## AQA GCSE Biology 8461

- Specification: AQA GCSE Biology 8461.
- The 100-question bank covers the seven subject topics: cell biology; organisation; infection and response; bioenergetics; homeostasis and response; inheritance, variation and evolution; and ecology.
- It also includes required-practical and working-scientifically questions.
- The bank is connected to the AQA GCSE Biology selector and gated by the 100-question readiness check.
- Source: AQA GCSE Biology 8461 specification and subject resources: https://www.aqa.org.uk/subjects/science/gcse/biology-8461


## AQA GCSE Chemistry 8462

- Specification: AQA GCSE Chemistry 8462.
- The 100-question bank covers all ten subject topics: atomic structure and the periodic table; bonding and properties; quantitative chemistry; chemical changes; energy changes; rate and extent of chemical change; organic chemistry; chemical analysis; chemistry of the atmosphere; and using resources.
- The bank is connected to the AQA GCSE Chemistry selector and gated by the 100-question readiness check.
- Source: AQA GCSE Chemistry 8462 specification and subject resources: https://www.aqa.org.uk/subjects/science/gcse/chemistry-8462


## AQA GCSE Physics 8463

- Specification: AQA GCSE Physics 8463.
- The 100-question bank covers all eight subject topics: energy; electricity; particle model of matter; atomic structure; forces; waves; magnetism and electromagnetism; and space physics.
- It also includes required-practical and working-scientifically questions.
- The bank is connected to the AQA GCSE Physics selector and gated by the 100-question readiness check.
- Source: AQA GCSE Physics 8463 specification and subject resources: https://www.aqa.org.uk/subjects/science/gcse/physics-8463


## AQA GCSE English Literature 8702

- Specification: AQA GCSE English Literature 8702.
- The 100-question bank covers Shakespeare, the 19th-century novel, modern texts, anthology poetry, unseen poetry, comparison, context, and analysis of language, form and structure.
- Questions focus on transferable analytical skills and exam response methods. They do not replace revision of the set texts selected by a student's centre.
- The bank is connected to the AQA GCSE English Literature selector and gated by the 100-question readiness check.
- Source: AQA GCSE English Literature 8702 specification and subject resources: https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702


## OCR GCSE English Literature J352

- Specification: OCR GCSE English Literature J352.
- The 100-question bank covers Shakespeare, 19th-century prose, modern prose and drama, poetry, unseen poetry, comparative analysis, literary context and critical reading.
- Questions focus on transferable analytical skills and exam response methods; they do not replace revision of the set texts selected by a student's centre.
- The bank is connected to the OCR GCSE English Literature selector and gated by the 100-question readiness check.
- Source: OCR GCSE English Literature J352 specification and assessment resources: https://www.ocr.org.uk/qualifications/gcse/english-literature-j352-from-2015/


## WJEC GCSE Biology 3400QS

- Specification: WJEC GCSE Biology 3400QS.
- The 100-question bank covers cells and organisation, transport, digestion, disease and response, plant physiology, homeostasis, inheritance, evolution, ecology and practical skills.
- The bank is connected to the WJEC GCSE Biology selector and gated by the 100-question readiness check.
- Source: WJEC GCSE Biology 3400QS specification and subject resources: https://www.wjec.co.uk/qualifications/biology-gcse/


## WJEC GCSE Chemistry 3410QS

- Specification: WJEC GCSE Chemistry 3410QS.
- The 100-question bank covers atomic structure, bonding, quantitative chemistry, chemical changes, energy changes, rates and equilibrium, organic chemistry, chemical analysis, the atmosphere and resources.
- The bank is connected to the WJEC GCSE Chemistry selector and gated by the 100-question readiness check.
- Source: WJEC GCSE Chemistry 3410QS specification and subject resources: https://www.wjec.co.uk/qualifications/chemistry-gcse/


## WJEC GCSE Physics 3420QS

- Specification: WJEC GCSE Physics 3420QS.
- The 100-question bank covers energy, electricity, the particle model, radioactivity, forces and motion, waves, magnetism and electromagnetism, energy resources, and practical skills.
- The bank is connected to the WJEC GCSE Physics selector and gated by the 100-question readiness check.
- Source: WJEC GCSE Physics 3420QS specification and subject resources: https://www.wjec.co.uk/qualifications/physics-gcse/


## WJEC GCSE Mathematics and Numeracy Double Award 3320QD

- Specification: WJEC GCSE Mathematics and Numeracy Double Award 3320QD.
- The 100-question bank covers number, ratio and proportion, algebra, geometry and measures, statistics and probability.
- It contains 70 Foundation questions and 30 Higher questions. Foundation selections use the Foundation bank; Higher selections can include both Foundation and Higher questions.
- The bank is connected to the WJEC GCSE Maths selector with a Foundation/Higher tier control and the 100-question readiness check.
- Source: WJEC GCSE Mathematics and Numeracy 3320QD specification and subject resources: https://www.wjec.co.uk/qualifications/mathematics-gcse/


## Eduqas GCSE Mathematics C300QS

- Specification: Eduqas GCSE Mathematics C300QS.
- The 100-question bank covers number, ratio and proportion, algebra, geometry and measures, statistics and probability.
- It contains 70 Foundation questions and 30 Higher questions. Foundation selections use the Foundation bank; Higher selections can include both Foundation and Higher questions.
- The bank is connected to the Eduqas GCSE Maths selector with a Foundation/Higher tier control and the 100-question readiness check.
- Source: Eduqas GCSE Mathematics C300QS specification and subject resources: https://www.eduqas.co.uk/qualifications/mathematics-gcse/


## Eduqas GCSE English Language C700QS

- Specification: Eduqas GCSE English Language C700QS.
- The 100-question bank covers reading comprehension, inference and evidence, language analysis, structure, viewpoint and tone, comparison, transactional writing, creative writing, technical accuracy and exam strategy.
- The bank is connected to the Eduqas GCSE English Language selector and gated by the 100-question readiness check.
- Source: Eduqas GCSE English Language C700QS specification and subject resources: https://www.eduqas.co.uk/qualifications/english-language-gcse/


## Eduqas GCSE English Literature C720QS

- Specification: Eduqas GCSE English Literature C720QS.
- The 100-question bank covers Shakespeare, 19th-century prose, modern prose and drama, poetry, unseen poetry, comparison, characterisation, literary context, language/form/structure and exam response skills.
- Questions focus on transferable analytical skills and do not replace revision of the set texts selected by a student's centre.
- The bank is connected to the Eduqas GCSE English Literature selector and gated by the 100-question readiness check.
- Source: Eduqas GCSE English Literature C720QS specification and subject resources: https://www.eduqas.co.uk/qualifications/english-literature-gcse/


## AQA A-level Biology 7402

- Specification: AQA A-level Biology 7402.
- The 100-question bank covers biological molecules and cells, membranes and transport, genetic information and gene expression, proteins and enzymes, exchange surfaces, transport in plants, photosynthesis, respiration, inheritance and evolution, ecology, homeostasis, nervous coordination and immunity.
- The bank is connected to the AQA A-level Biology selector and uses the same completeness gate and no-repeat history as other board-specific banks.
- Source: AQA A-level Biology 7402 specification: https://www.aqa.org.uk/subjects/biology/a-level/biology-7402


## AQA A-level Chemistry 7405

- Specification: AQA A-level Chemistry 7405.
- The 100-question bank covers atomic structure and amount of substance, bonding and intermolecular forces, energetics, kinetics and equilibria, redox and electrode potentials, periodicity and Group 2, Group 7 and transition metals, organic mechanisms, functional groups and reactions, polymers and synthesis.
- The bank is connected to the AQA A-level Chemistry selector and gated by the common 100-question readiness check.
- Source: AQA A-level Chemistry 7405 specification: https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405


## AQA A-level Physics 7408

- Specification: AQA A-level Physics 7408.
- The 100-question bank covers measurements and mechanics, materials, particles and radiation, nuclear physics, waves, electricity, capacitors and electric fields, magnetic fields, gravitational fields and astrophysics.
- The bank is connected to the AQA A-level Physics selector and gated by the common 100-question readiness check.
- Source: AQA A-level Physics 7408 specification: https://www.aqa.org.uk/subjects/physics/a-level/physics-7408


## AQA A-level Mathematics 7357

- Specification: AQA A-level Mathematics 7357.
- The 100-question bank covers algebra and functions, polynomials, coordinate geometry, sequences and series, trigonometry, exponentials and logarithms, differentiation, integration, statistics, probability and mechanics.
- The bank is connected to the AQA A-level Mathematics selector and gated by the common 100-question readiness check.
- Source: AQA A-level Mathematics 7357 specification: https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357


## AQA A-level English Language 7702

- Specification: AQA A-level English Language 7702.
- The 100-question bank covers child language acquisition, language and the brain, social groups, occupation, power and gender, language change, standardisation, World Englishes, language investigation methods and linguistic analysis.
- The bank is connected to the AQA A-level English Language selector and gated by the common 100-question readiness check.
- Source: AQA A-level English Language 7702 specification: https://www.aqa.org.uk/subjects/english/as-and-a-level/english-language-7702


## AQA A-level English Literature 7712/7717

- Specifications: AQA A-level English Literature A 7712 and English Literature B 7717.
- The 100-question bank covers literary form and genre, poetic structure, narrative voice, drama and stagecraft, figurative language, literary contexts, critical approaches, comparative methods and independent/unseen analysis.
- Questions focus on transferable literary analysis rather than assuming a particular centre's set-text choices.
- The bank is connected to the AQA A-level English Literature selector and gated by the common 100-question readiness check.
- Sources: AQA A-level English Literature A 7712 and English Literature B 7717 specifications: https://www.aqa.org.uk/subjects/english/as-and-a-level/english-literature-a-7712 and https://www.aqa.org.uk/subjects/english/as-and-a-level/english-literature-b-7717


## WJEC A-level Mathematics 1300QS

- Specification: WJEC A-level Mathematics 1300QS.
- The 100-question bank covers algebra and functions, coordinate geometry, sequences and series, trigonometry, differentiation, integration, exponentials and logarithms, vectors, statistics, probability and mechanics.
- The bank is connected to the WJEC A-level Mathematics selector and gated by the common 100-question readiness check.
- Source: WJEC A-level Mathematics 1300QS specification: https://www.wjec.co.uk/qualifications/mathematics/


## WJEC A-level Biology 1400QS

- Specification: WJEC A-level Biology 1400QS.
- The 100-question bank covers cell structure and membranes, biological molecules and enzymes, DNA and protein synthesis, meiosis and inheritance, circulation and gas exchange, kidney function and homeostasis, photosynthesis and plant transport, respiration, populations and ecosystems.
- The bank is connected to the WJEC A-level Biology selector and gated by the common 100-question readiness check.
- Source: WJEC A-level Biology 1400QS specification and subject resources: https://www.wjec.co.uk/qualifications/biology/


## WJEC A-level Chemistry 1410QS

- Specification: WJEC A-level Chemistry 1410QS.
- The 100-question bank covers atomic structure and amount of substance, bonding and structure, energetics and kinetics, redox and electrochemistry, periodicity and Group 2, halogens and transition elements, organic mechanisms, functional groups and synthesis, and analytical chemistry.
- The bank is connected to the WJEC A-level Chemistry selector and gated by the common 100-question readiness check.
- Source: WJEC A-level Chemistry 1410QS specification and subject resources: https://www.wjec.co.uk/qualifications/chemistry/


## WJEC A-level Physics 1420QS

- Specification: WJEC A-level Physics 1420QS.
- The 100-question bank covers mechanics, circular motion and gravitation, wave properties, refraction and electromagnetic radiation, electric circuits, capacitors and fields, particles and nuclear physics, astrophysics, thermal physics and materials.
- The bank is connected to the WJEC A-level Physics selector and gated by the common 100-question readiness check.
- Source: WJEC A-level Physics 1420QS specification and subject resources: https://www.wjec.co.uk/qualifications/physics/


## WJEC A-level English Language 1700QS

- Specification: WJEC A-level English Language 1700QS.
- The 100-question bank covers child language acquisition, social and regional variation, gender and identity, language change, World Englishes, institutional power, spoken discourse, research ethics, corpus methods and textual analysis.
- The bank is connected to the WJEC A-level English Language selector and gated by the common 100-question readiness check.
- Source: WJEC A-level English Language 1700QS specification and subject resources: https://www.wjec.co.uk/qualifications/english-language/


## WJEC A-level English Literature 1720QS

- Specification: WJEC A-level English Literature 1720QS.
- The 100-question bank covers literary forms and genres, poetic structure, prose narrative, drama and stagecraft, figurative language, literary context, critical approaches, comparative methods and independent/unseen analysis.
- Questions focus on transferable literary analysis rather than assuming a particular centre's set-text choices.
- The bank is connected to the WJEC A-level English Literature selector and gated by the common 100-question readiness check.
- Source: WJEC A-level English Literature 1720QS specification and subject resources: https://www.wjec.co.uk/qualifications/english-literature/


## Eduqas A-level Biology A400QS

- Specification: Eduqas A-level Biology A400QS.
- The 100-question bank covers cell structure and membranes, biological molecules, gene expression, inheritance and evolution, circulation and gas exchange, kidney function and homeostasis, photosynthesis and plant transport, respiration, ecology and immunity.
- The bank is connected to the Eduqas A-level Biology selector and gated by the common 100-question readiness check.
- Source: Eduqas A-level Biology A400QS specification and subject resources: https://www.eduqas.co.uk/qualifications/biology-as-a-level/


## Eduqas A-level Chemistry A410QS

- Specification: Eduqas A-level Chemistry A410QS.
- The 100-question bank covers atomic structure and moles, bonding and intermolecular forces, energetics, kinetics, equilibrium and acids, redox and electrochemistry, periodicity and transition metals, organic mechanisms, functional groups and synthesis, and analytical chemistry.
- The bank is connected to the Eduqas A-level Chemistry selector and gated by the common 100-question readiness check.
- Source: Eduqas A-level Chemistry A410QS specification and subject resources: https://www.eduqas.co.uk/qualifications/chemistry-as-a-level/


## Eduqas A-level Physics A420QS

- Specification: Eduqas A-level Physics A420QS.
- The 100-question bank covers mechanics, circular motion and gravitation, waves and interference, refraction and electromagnetic radiation, electric circuits, capacitors and magnetic fields, nuclear physics, fields and astrophysics, thermal physics and materials, and quantum physics.
- The bank is connected to the Eduqas A-level Physics selector and gated by the common 100-question readiness check.
- Source: Eduqas A-level Physics A420QS specification and subject resources: https://www.eduqas.co.uk/qualifications/physics-as-a-level/


## Eduqas A-level English Language A700QS

- Specification: Eduqas A-level English Language A700QS.
- The 100-question bank covers child language acquisition, social and regional variation, gender and identity, historical change, standardisation and World Englishes, institutional power, spoken discourse, research ethics, corpus methods and textual analysis.
- The bank is connected to the Eduqas A-level English Language selector and gated by the common 100-question readiness check.
- Source: Eduqas A-level English Language A700QS specification and subject resources: https://www.eduqas.co.uk/qualifications/english-language-as-a-level/


## Eduqas A-level English Literature A720QS

- Specification: Eduqas A-level English Literature A720QS.
- The 100-question bank covers literary form and genre, poetic structure, prose narrative, drama and stagecraft, figurative language, literary context, critical approaches, comparative methods and independent/unseen analysis.
- Questions focus on transferable literary analysis rather than assuming a particular centre's set-text choices.
- The bank is connected to the Eduqas A-level English Literature selector and gated by the common 100-question readiness check.
- Source: Eduqas A-level English Literature A720QS specification and subject resources: https://www.eduqas.co.uk/qualifications/english-literature-as-a-level/


## Pearson Edexcel A-level Chemistry 9CH0

- Specification: Pearson Edexcel A-level Chemistry 9CH0.
- The 100-question bank covers atomic structure, bonding, quantitative chemistry, energetics, kinetics and equilibrium, redox and electrochemistry, periodicity and transition metals, organic mechanisms, functional-group synthesis and analytical chemistry.
- The bank is connected to the Pearson Edexcel A-level Chemistry selector and gated by the common 100-question readiness check.
- Source: Pearson Edexcel A-level Chemistry 9CH0 specification: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/chemistry-2015.html


## Pearson Edexcel A-level Physics 9PH0

- Specification: Pearson Edexcel A-level Physics 9PH0.
- The 100-question bank covers mechanics, circular motion and gravitation, waves and interference, refraction and electromagnetic radiation, electric circuits, capacitors and magnetic fields, particles and nuclear physics, gravitational and electric fields, thermal physics and materials, and quantum physics.
- The bank is connected to the Pearson Edexcel A-level Physics selector and gated by the common 100-question readiness check.
- Source: Pearson Edexcel A-level Physics 9PH0 specification: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/physics-2015.html


## Pearson Edexcel A-level Biology 9BI0 / 9BN0

- Specifications: Pearson Edexcel A-level Biology A 9BI0 and Biology B (Salters-Nuffield) 9BN0.
- The 100-question bank covers cell biology, biological molecules, gene expression, inheritance and evolution, circulation and gas exchange, kidney function and homeostasis, plant biology, respiration, immunity and ecology.
- The current bank focuses on shared core biological concepts across both routes; route-specific enrichment still requires a separate specification-level audit.
- The bank is connected to the Pearson Edexcel A-level Biology selector and gated by the common 100-question readiness check.
- Sources: Pearson Edexcel Biology A 9BI0 and Biology B 9BN0 specifications: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/biology-a-2015.html and https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/biology-b-2015.html


## Pearson Edexcel A-level Mathematics 9MA0

- Specification: Pearson Edexcel A-level Mathematics 9MA0.
- The 100-question bank covers algebra and functions, coordinate geometry, sequences and series, trigonometry, differentiation, integration, exponentials and logarithms, vectors, probability and statistics, and mechanics.
- The bank is connected to the Pearson Edexcel A-level Mathematics selector and gated by the common 100-question readiness check.
- Source: Pearson Edexcel A-level Mathematics 9MA0 specification: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.html


## Pearson Edexcel A-level English Language 9EN0

- Specification: Pearson Edexcel A-level English Language 9EN0.
- The 100-question bank covers child language acquisition, regional and social variation, gender and identity, historical and semantic change, standardisation and World Englishes, institutional power, spoken discourse, research methods and corpus analysis.
- The bank is connected to the Pearson Edexcel A-level English Language selector and gated by the common 100-question readiness check.
- Source: Pearson Edexcel A-level English Language 9EN0 specification: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/english-language-2015.html


## Pearson Edexcel A-level English Literature 9ET0

- Specification: Pearson Edexcel A-level English Literature 9ET0.
- The 100-question bank covers literary forms and genres, poetic structure, prose narrative, drama and stagecraft, figurative language, literary context, critical approaches, comparative methods and independent/unseen analysis.
- Questions focus on transferable literary analysis rather than assuming a particular centre's set-text choices.
- The bank is connected to the Pearson Edexcel A-level English Literature selector and gated by the common 100-question readiness check.
- Source: Pearson Edexcel A-level English Literature 9ET0 specification: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/english-literature-2015.html


## OCR GCSE Biology A (J247) and Biology B (J257)

- Specifications: OCR GCSE Biology A (Gateway Science) J247 and Biology B (Twenty First Century Science) J257.
- The 100-question bank is designed around shared GCSE biology foundations across both routes: cell structure, genes and inheritance, health and disease, ecosystems, photosynthesis, respiration, human body systems, coordination, evolution, and practical/data skills.
- The bank is connected to the OCR GCSE Biology selector and gated by the common 100-question readiness check.
- The two specifications have distinct topic structures and some route-specific content. The shared bank should not be described as comprehensive route-specific coverage; a future selector for Biology A versus Biology B would allow dedicated question sets.
- Official sources: https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-biology-a-j247-from-2016/ and https://www.ocr.org.uk/qualifications/gcse/twenty-first-century-science-suite-biology-b-j257-from-2016/


## OCR GCSE Chemistry A (J248) and Chemistry B (J258)

- Specifications: OCR GCSE Chemistry A (Gateway Science) J248 and Chemistry B (Twenty First Century Science) J258.
- The 100-question bank covers shared GCSE chemistry foundations: particles and atomic structure, periodic trends, bonding and materials, reactions and equations, acids and salts, electrolysis, rates and energetics, metals and extraction, organic chemistry, environmental chemistry, analysis and practical skills.
- The bank is connected to the OCR GCSE Chemistry selector and gated by the common 100-question readiness check.
- The two specifications have distinct topic structures and some route-specific content. The shared bank should not be described as comprehensive route-specific coverage; a future selector for Chemistry A versus Chemistry B would allow dedicated question sets.
- Official sources: https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-chemistry-a-j248-from-2016/ and https://www.ocr.org.uk/qualifications/gcse/twenty-first-century-science-suite-chemistry-b-j258-from-2016/


## OCR GCSE Physics A (J249) and Physics B (J259)

- Specifications: OCR GCSE Physics A (Gateway Science) J249 and Physics B (Twenty First Century Science) J259.
- The 100-question bank covers shared GCSE physics foundations: forces and motion, energy and work, electricity, magnetism and electromagnetism, waves and the electromagnetic spectrum, radioactivity, matter and thermal physics, energy resources and environmental physics, and practical/data skills.
- The bank is connected to the OCR GCSE Physics selector and gated by the common 100-question readiness check.
- The two specifications have distinct topic structures and some route-specific content. The shared bank should not be described as comprehensive route-specific coverage; a future selector for Physics A versus Physics B would allow dedicated question sets.
- Official sources: https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-physics-a-j249-from-2016/ and https://www.ocr.org.uk/qualifications/gcse/twenty-first-century-science-suite-physics-b-j259-from-2016/


## OCR A-level English Language H470

- Specification: OCR A-level English Language H470, Specification Version 2.0 (2026).
- The 100-question bank covers phonetics, phonology and prosodics; lexis and semantics; grammar and morphology; pragmatics; discourse; child language acquisition; language variation and identity; language in the media and power; language change; and independent research methods.
- The bank is connected to the OCR A-level English Language selector and gated by the common 100-question readiness check.
- Official source: https://www.ocr.org.uk/qualifications/as-a-level-gce/english-language-h070-h470-from-2015/


## OCR A-level Biology A (H420) and Biology B (H422)

- Specifications: OCR A-level Biology A H420 (Version 4.1, 2026) and Biology B (Advancing Biology) H422 (Version 3.0, 2025).
- The 100-question bank covers shared advanced biology foundations: cell structure and microscopy, biological molecules and enzymes, membrane transport, exchange and transport systems, immunity and biodiversity, homeostasis and communication, photosynthesis and respiration, genetics and gene technologies, reproduction and development, ecology and practical methods.
- The bank is connected to the OCR A-level Biology selector and gated by the common 100-question readiness check.
- H420 and H422 have distinct module structures and some route-specific content. This shared bank covers overlapping concepts and should not be described as complete route-specific coverage; a future selector for Biology A versus Biology B would allow dedicated banks.
- Official sources: https://www.ocr.org.uk/qualifications/as-and-a-level/biology-a-h020-h420-from-2015/ and https://www.ocr.org.uk/qualifications/as-and-a-level/biology-b-advancing-biology-h022-h422-from-2015/


## OCR A-level Chemistry A (H432) and Chemistry B (H433)

- Specifications: OCR A-level Chemistry A H432 (Version 2.9, 2025) and Chemistry B (Salters) H433 (Version 4.0, 2025).
- The 100-question bank covers shared advanced chemistry foundations: atomic structure and stoichiometry, bonding, energetics and kinetics, equilibrium, acids and redox, periodicity, inorganic chemistry, organic mechanisms and functional groups, polymers, spectroscopy, analytical methods and practical chemistry.
- The bank is connected to the OCR A-level Chemistry selector and gated by the common 100-question readiness check.
- H432 and H433 use different course structures and H433 is context-led. This shared bank covers overlapping chemistry concepts and should not be described as complete route-specific coverage; a future selector for Chemistry A versus Chemistry B would allow dedicated banks.
- Official sources: https://www.ocr.org.uk/qualifications/as-and-a-level/chemistry-a-h032-h432-from-2015/ and https://www.ocr.org.uk/qualifications/as-and-a-level/chemistry-b-salters-h033-h433-from-2015/


## OCR A-level Physics A (H556) and Physics B (H557)

- Specifications: OCR A-level Physics A H556 (Version 3.0, 2026) and Physics B (Advancing Physics) H557 (Version 2.9, 2026).
- The 100-question bank covers shared advanced physics foundations: measurement and data analysis, mechanics and momentum, work and energy, waves and quantum phenomena, electricity and capacitors, electric/magnetic/gravitational fields, thermal physics and oscillations, nuclear and particle physics, astrophysics, medical imaging and practical methods.
- The bank is connected to the OCR A-level Physics selector and gated by the common 100-question readiness check.
- H556 and H557 use different module structures and H557 has a stronger context-led emphasis. This shared bank covers overlapping physics concepts and should not be described as complete route-specific coverage; a future selector for Physics A versus Physics B would allow dedicated banks.
- Official sources: https://www.ocr.org.uk/qualifications/as-and-a-level-gce/physics-a-h156-h556-from-2015/ and https://www.ocr.org.uk/qualifications/as-and-a-level/physics-b-advancing-physics-h157-h557-from-2015/


## OCR A-level Mathematics A (H240) and Mathematics B (MEI) H640

- Specifications: OCR A-level Mathematics A H240 and Mathematics B (MEI) H640.
- The 100-question bank covers shared pure mathematics, statistics and mechanics foundations: algebra and functions, proof and sequences, coordinate geometry and vectors, trigonometry and logarithms, differentiation and integration, numerical methods, sampling and distributions, hypothesis testing, kinematics, forces and moments.
- The bank is connected to the OCR A-level Mathematics selector and gated by the common 100-question readiness check.
- H240 and H640 share much of the mathematical content but differ in structure and assessment approach. The bank does not include cohort-specific pre-release data-set questions or H640 comprehension-passage questions; those require separate contextual material.
- Official sources: https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/ and https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-b-mei-h630-h640-from-2017/


## OCR A-level English Literature H472

- Specification: OCR A-level English Literature H472, Specification Version 1.3 (2024).
- The 100-question bank covers the H472 assessment objectives (AO1–AO5), close reading, language and structure, drama and performance, poetry, prose narration, literary context and genre, comparative study, unseen texts, and post-1900 non-exam assessment.
- The bank is connected to the OCR A-level English Literature selector and gated by the common 100-question readiness check.
- The bank is deliberately skills- and specification-focused rather than tied to a centre's chosen set texts. OCR announced revised Component 01 set texts for first teaching in September 2027; current texts remain assessed through June 2028. Text-specific questions should therefore be maintained as separate, cohort-aware sets.
- Official sources: https://www.ocr.org.uk/qualifications/as-and-a-level/english-literature-h072-h472-from-2015/ and https://www.ocr.org.uk/administration/support-and-tools/subject-updates/asal-english-literature-set-texts-758817/


## 1 January 2027 release audit

The following nine board/subject/qualification combinations have been removed from board-specific play and marked **in progress**. Their current source files combine distinct awarding-body specifications into a single bank. A shared-core question set is not sufficient evidence of full route-specific coverage, so these combinations now fall back to clearly labelled general revision until separate route-specific banks are written and checked:

- OCR GCSE Biology: J247 (Biology A / Gateway Science) and J257 (Biology B / Twenty First Century Science).
- OCR GCSE Chemistry: J248 (Chemistry A / Gateway Science) and J258 (Chemistry B / Twenty First Century Science).
- OCR GCSE Physics: J249 (Physics A / Gateway Science) and J259 (Physics B / Twenty First Century Science).
- OCR A-level Mathematics: H240 (Mathematics A) and H640 (Mathematics B / MEI).
- OCR A-level Biology: H420 (Biology A) and H422 (Biology B / Advancing Biology).
- OCR A-level Chemistry: H432 (Chemistry A) and H433 (Chemistry B / Salters).
- OCR A-level Physics: H556 (Physics A) and H557 (Physics B / Advancing Physics).
- AQA A-level English Literature: 7712 (Literature A) and 7717 (Literature B).
- Pearson Edexcel A-level Biology: 9BN0 (Biology A / Salters-Nuffield) and 9BI0 (Biology B).

These are not being described as completed route-specific banks merely because they contain 100 questions. Re-release requires separate specification selection or separate course banks, route-specific coverage, and renewed answer/explanation checks. The catalogue and automated release tests now enforce this hold.

Official route references:
- OCR GCSE Biology A J247: https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-biology-a-j247-from-2016/
- OCR GCSE Biology B J257: https://www.ocr.org.uk/qualifications/gcse/twenty-first-century-science-suite-biology-b-j257-from-2016/
- OCR A-level Biology A H420: https://www.ocr.org.uk/qualifications/as-and-a-level/biology-a-h020-h420-from-2015/
- OCR A-level Biology B H422: https://www.ocr.org.uk/qualifications/as-and-a-level/biology-b-h022-h422-from-2015/
- AQA A-level English Literature A 7712: https://www.aqa.org.uk/subjects/english/a-level/english-7712/specification
- AQA A-level English Literature B 7717: https://www.aqa.org.uk/subjects/english/a-level/english-7717/specification
- Pearson Edexcel A-level Biology A 9BN0: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/biology-a-2015.html
- Pearson Edexcel A-level Biology B 9BI0: https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/biology-b-2015.html


## Follow-up content QA — 1 January 2027

- The AQA GCSE Maths 8300, Pearson Edexcel GCSE Maths 1MA1 and OCR GCSE Maths J560 generators, plus AQA GCSE English Language 8700, OCR J351 and Pearson 1EN0/1EN2, each create 40 question families with 10 variants per family. Their previous every-fourth-question sampler selected only 10 families because the draft data is variant-major. All seven now use a balanced sample of 100 questions covering all 40 families (20 families contribute three questions and 20 contribute two). Automated tests assert all 40 families are present in every bank.
- Existing sparse editor changes are migrated by stable question ID: the three maths banks use migration version 2, and the four English Language banks are added in version 3. This prevents saved edits from being silently attached to a different question when the sample order changes.
- OCR GCSE English Language J351 now passes automated structural checks for 100 unique stems, four distinct options, valid answer indices, explanations and bank metadata. The four generated English banks now also have all 40 families represented. This does not replace extended writing or full unseen-source paper practice.
- AQA GCSE English Language 8700's critical-evaluation questions now reference AO4 rather than AO1; a regression test protects the assessment-objective mapping.
- WJEC GCSE English Language 3700QS and English Literature 3720QS remain available only as legacy-course practice and are explicitly labelled **LEGACY** in the game. They must not be confused with the combined 3750/3755 qualifications for newer cohorts.
- AQA GCSE Chemistry 8462 and WJEC GCSE Chemistry 3410QS percentage-by-mass questions now explicitly name the element being calculated; regression tests verify all ten numerical answers in each bank. AQA Chemistry's pressure/equilibrium and reaction-completion wording has also been tightened to state the necessary conditions.
- A source scan across all 67 library TypeScript files found no obvious dangling references to missing diagrams, figures or tables, and no remaining generic “named element” wording.
- WJEC GCSE Biology 3400QS, Chemistry 3410QS and Physics 3420QS remain available as theory practice. The game labels them **THEORY ONLY** because the updated specifications add a Unit 3 scientific-enquiry/practical assessment for teaching from September 2026, which these question banks do not yet cover.
- The common bank checks are structural and metadata checks. They do not, by themselves, prove every subject fact or calculation has been independently reviewed by a subject specialist. The interface now describes released content as original board-specific practice questions, not as official or expert-certified exam-board questions.

The production-branch validation on 1 January 2027 completed successfully: 68 test files and 293 tests passed, the production build succeeded, and TypeScript completed without errors. This is a software/content-structure check, not a claim of independent subject-expert sign-off.
