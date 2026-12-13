# Source Inventory — PA 103

Last updated: 2026-12-13

## Raw sources processed

| File | Path | Pages | Type | Status | Feeds |
| --- | --- | --- | --- | --- | --- |
| Balassa_Reviewer_PA103.pdf | 00_RAW_SOURCES/ | 8 | Student reviewer (Taglish) | EXTRACTED, full text layer | topics/balassa_economic_integration.md |
| Lindberg_PA103_Study_Guide.pdf | 00_RAW_SOURCES/ | 18 | Class study guide with 3 case studies | EXTRACTED, full text layer | topics/lindberg_multidimensional.md |
| PA 103 - Haas The Joys and Anguish of Pretheorzing (1).pdf | 00_RAW_SOURCES/ | 37 | Class slides (Agaloos and Montero) | EXTRACTED, 18 of 37 slides are dividers or diagrams with little text | topics/haas_pretheorizing.md |
| PA 103 raw notes .pdf | 00_RAW_SOURCES/ | 218 | Compiled class/group reports: League of Nations, UN, Deutsch, Nye 1968, Haas, Mitrany, Balassa reviewer, Mattli, NATO | EXTRACTED 2026-12-11, word-per-line output joined into page paragraphs | topics/league_collective_security_failure.md, topics/un_collective_action.md, topics/deutsch_security_community.md, topics/nye_disaggregation_1968.md, topics/mitrany_working_peace.md, topics/mattli_demand_supply.md, topics/nato_is_nato_dead.md (Haas/Balassa pages duplicate already-digested sources) |
| NATO_Calope&Dumadag.pdf | Downloads (too large to commit; extracted text committed) | 26 | Group report slides on NATO (Calope and Dumadag) | EXTRACTED 2026-12-11 | topics/nato_is_nato_dead.md |
| MATTLI_Explaining Regional Integration Outcomes.pdf | Downloads (too large to commit; extracted text committed) | 15 | Class slides on Mattli 1999 | EXTRACTED 2026-12-11 | topics/mattli_demand_supply.md |
| European Union Regional Integration.pptx.pdf | 00_RAW_SOURCES/ | 23 | Group report slides on the EU (Verbo and Martinez) | EXTRACTED 2026-12-12, joined into page paragraphs | topics/eu_regional_integration.md |
| Nile Basin Initiative - PA 103.pdf | 00_RAW_SOURCES/ | 2 | NBI report (Corado); a second copy with an added byline exists in Downloads and was not archived | EXTRACTED 2026-12-13, joined into page paragraphs | topics/nile_basin_class_report.md |
| PA103_Nile_Basin_Reflection_Updated.pdf (+ .docx original) | 00_RAW_SOURCES/ | 1 | Polished NBI reflection by Corado for PA 103; primary source for the class report | EXTRACTED 2026-12-13 | topics/nile_basin_class_report.md |

Extracted text: `00_RAW_SOURCES/_extracted/*.txt`, one file per PDF, with `===== PAGE n =====` markers. Extracted with Python `pypdf` (no OCR). The 2026-12-11 files were additionally joined from word-per-line output into one paragraph per page for readability. The extracted files are derived copies; the PDFs remain the source of truth.

## Other sources

| File | Path | Status |
| --- | --- | --- |
| 00_NORTH_STAR.md | root | READ, used to map A1 readings and clusters |
| Web research (readings 19-29, 25 organizations) | 01_FINAL_NOTES/topics/web/ | WEB drafts reviewed 2026-10-27; citations in SOURCE_REFERENCE_MAP.md; MECA and WAICO remain placeholders (open questions) |
| (class slides for other readings) | not provided | GAP |

## Notes
- None of the PDFs is the original paper. They are class-made summaries, so treat page numbers and quotes as second-hand.
- A1 readings 2-18: WEB notes written 2026-10-27 from open-access abstracts/summaries (marked WEB). Class slides remain the authoritative source when available. Since 2026-12-11, readings 2 (Mitrany), 11 (Deutsch), 17 (Nye 1968), 18 (Mattli) and 20 (Lindberg) also have class-sourced topic notes; NATO, the League of Nations and the UN have class-sourced report notes. Since 2026-12-12 the EU has one too, and all 22 web-only reading notes carry a central-idea plus supporting-ideas summary.
- The Haas PDF is about 118 MB and is git-ignored (GitHub rejects files over 100 MB). The NATO (20 MB) and Mattli (32 MB) decks are likewise kept out of git; only their extracted text is committed.
