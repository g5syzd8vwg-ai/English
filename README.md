# Maritime English Interview PWA — v1.5.1 (operational release; legacy bank clearly marked)

A browser-based maritime interview aid for auditors and recruiters. It is not an automated English exam, candidate scoring system or speech assessment tool.

## Current release status

**Application shell:** v1.5.1. **Question bank:** v1.4.4 (1,205 records). These are separate version numbers and are checked at application startup.

**The application shell is operational; the legacy question bank is not approved as a professionally validated final bank.** Version 1.5.1 makes this status explicit and records the editorial standard and quality findings. Do not treat 1,205 unique English prompts as proof of 1,205 sound interview questions.

A full-bank review found repeated generic answer criteria and candidate examples that do not answer the corresponding question in several categories. Examples include early PERSONAL records, GENERAL prompts and repeated guidance in DECK, BRIDGE and SAFETY. The original records are retained for traceability; they must be reviewed and promoted question by question.

## Methodological source roles

- **IMO Standard Marine Communication Phrases (SMCP), 2002:** operational communication situations, communicative functions and standard phraseology.
- **IMO Multilingual Glossary on IMO SMCP:** maritime terminology and bilingual meaning control.
- **Interview Techniques (CK Futures):** competency-based interview design and STAR evidence gathering (Situation, Task, Action, Result).
- **Preparing for an Interview (Career Education Office, Summer 2025):** behavioural interviewing, clear and complete answers, and clarification of ambiguous questions.

The IMO sources establish maritime content and terminology. The interview-method sources establish how to elicit evidence of a candidate's knowledge, actions, judgement and personal contribution. None of these sources should be used as a reason to invent a question or technical answer.

## Editorial standard for promotion

Each approved question must have:
1. A clear professional purpose and one primary competency.
2. A defined type: Professional Knowledge, Practical Application, Situational Response, Experience and Competency, or Leadership and Decision Making.
3. Natural English and a Russian translation with exactly the same meaning.
4. Role eligibility consistent with actual duties and authority.
5. Question-specific auditor guidance, key terms, answer criteria and a relevant illustrative answer.
6. Optional behavioural follow-up using STAR where relevant; explicitly identify the candidate's own actions and outcome.
7. Source basis and technical validation status where the answer depends on regulations, equipment or shipboard procedures.

A model answer is illustrative, never a memorised script or the only acceptable answer. Do not infer a candidate's authority from rank alone. Ship-specific procedures and limits must be checked against the vessel SMS, approved manuals and manufacturer documentation.

## Included application features

- Rank and category filters, bilingual and Auditor Guide search, manual selection and category-balanced random sessions.
- Russian translation visibility toggle, question copy, keyboard navigation and visible session progress.
- Strict startup validation of question IDs, English prompt uniqueness, required fields and bank/audit version consistency.
- Auditor-only guidance panel.
- Previous / next / skip / shuffle.
- Local persistence of selections and session state.
- JSON export/import of local app state (not encrypted; do not place sensitive candidate information in the backup).
- Installable PWA and versioned service-worker cache.

## Deploy

The Pages deployment uses the repository root and the `main` branch. The current Pages URL is:

GitHub Pages: https://g5syzd8vwg-ai.github.io/English/

## Privacy and limitations

No candidate answers, personal interview notes, grades, audio or speech transcripts are collected. Selection and session state are stored in the browser. JSON backup contains local app state and question IDs; it is not encrypted.

## Files

- `questions.json` — retained legacy working bank.
- `BANK_AUDIT.json` — bank counts, quality status and methodology metadata.
- `EDITORIAL_STANDARD.md` — question-level editorial and validation rules.
- `BANK_QUALITY_AUDIT.md` — findings from the current bank review.
