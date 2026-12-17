# Bank Quality Audit — 17 December 2026

## Executive finding

The legacy bank contains **1,205 records and 1,205 distinct English prompt strings**. That is a lexical uniqueness result, not a content-quality result. A review of repeated field values and representative records found serious Auditor Guide quality defects. The bank must not be represented as a professionally validated final product.

## Measured field repetition

The review counted distinct values and repeated values in each category. Repetition alone is not always an error (some general criteria can legitimately recur), but very high repetition across unrelated questions is a strong indicator that the guidance is templated rather than question-specific.

| Category | Records | Auditor hints (distinct / max repeat) | Answer criteria (distinct / max repeat) | Candidate examples (distinct / max repeat) |
|---|---:|---:|---:|---:|
| PERSONAL | 25 | 2 / 20 | 10 / 6 | 10 / 6 |
| GENERAL | 60 | 3 / 40 | 46 / 15 | 52 / 6 |
| CONTRACTS | 170 | 5 / 128 | 127 / 22 | 126 / 22 |
| SHIP | 150 | 3 / 128 | 114 / 21 | 127 / 21 |
| DECK | 200 | 4 / 127 | 142 / 44 | 142 / 44 |
| BRIDGE | 200 | 4 / 128 | 146 / 48 | 146 / 48 |
| ENGINE | 150 | 3 / 130 | 146 / 2 | 146 / 2 |
| SAFETY | 150 | 3 / 124 | 114 / 23 | 114 / 23 |
| COMM | 100 | 3 / 85 | 97 / 3 | 97 / 3 |

## Representative defects

- **PERSONAL-0001 to PERSONAL-0003:** three different questions share a generic criterion and the same example, "I was born in Saint Petersburg." That example only answers the first question.
- **GENERAL:** many prompts share a generic criterion about giving a clear answer, while sample answers are reused even where they do not address the question asked.
- **DECK:** some groups reuse identical criteria and examples across different operations. A question about the purpose of a snap-back zone, for example, must not be supported by an example describing rope inspection.
- **BRIDGE:** repeated criteria and examples across distinct navigation questions mean the guide cannot reliably distinguish the knowledge being tested.
- **SAFETY:** some separate questions about alarms, fire patrols, enclosed-space entry and toolbox talks share the same fire-response criteria and sample answer.

## Interpretation

The previous automated checks primarily established schema completeness, ID uniqueness and English prompt uniqueness. They did not establish semantic translation accuracy, question-specific guide quality, competency coverage or technical correctness. The earlier label "1,205 answer guides" therefore overstated what had actually been verified.

## Required corrective action

1. Retain the current records as a traceable legacy draft; do not delete or silently rewrite historical IDs.
2. Review every record against the Editorial Standard.
3. Map each active question to one question type and one primary competency.
4. Rewrite generic or mismatched Auditor Guide content.
5. Review English/Russian pairs for exact semantic equivalence.
6. Verify technical criteria against appropriate maritime references and vessel-specific documents.
7. Publish only reviewed records; keep the remainder in a clearly labelled draft/archive bank.

## Release status

**BLOCKED_FOR_FINAL_RELEASE.** Version 1.5.0 updates the application notice, methodology and audit trail. It does not claim that all 1,205 legacy records have been rewritten or technically approved.
