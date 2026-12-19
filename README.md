# Maritime English Interview PWA — v3.2.0

## Interview workspace
- Active question bank: **1,044** short, direct maritime English interview questions (bank v3.1.1).
- Most questions are designed for one- or two-sentence spoken answers.
- The interview tool focuses on English comprehension, grammar, vocabulary, fluency and intelligibility. It does not score specialist technical knowledge.
- No candidate scoring, AI assessment, speech recording or transcription.

## Study Library
- A separate, source-linked learning area is included for maritime English study.
- Includes 23 lesson records based on V. I. Bobrovsky, *Business English for Seafarers*, 3rd revised edition (1984), with printed-page references, lesson topics and original practice prompts.
- Original practice prompts are not copied textbook exercises. The catalogue preserves source attribution and lesson structure.
- The 1984 material is historical language-learning content, not current operational or regulatory guidance. Verify current requirements against applicable IMO instruments, law, vessel SMS and approved manuals.
- The 2019 general-English test collection by R. E. Musagulova and I. A. Chernichenko is listed as awaiting its PDF source. Its original tests and answer keys are not fabricated.

## Active application files
- `index.html`
- `app-v3.2.0.js`
- `sw-v3.2.0.js`
- `language_questions.v3.1.1.json`
- `study-library.js`
- `study-library.json`

The older unversioned `app.js` / `sw.js` and prior versioned assets are retained for traceability and are not the active entry-point scripts.

## Offline and local data
The Service Worker precaches the active application, question bank and Study Library catalogue. Existing interview selections, session state and JSON backup/import remain handled by the interview application.
