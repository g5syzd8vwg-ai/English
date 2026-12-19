# Maritime English Interview PWA — v3.3.0

## Interview workspace
- Active question bank: **1,044** short, direct maritime English interview questions (bank v3.1.1).
- The interview tool focuses on English comprehension, grammar, vocabulary, fluency and intelligibility. It does not score specialist technical knowledge.
- No candidate scoring, AI assessment, speech recording or transcription.
- Existing interview sessions, selections and JSON backup/import remain in the active application.

## Study Library
- The Study Library is separate from the interview question bank and now contains **23 Maritime English lessons** and **19 General English activities**.
- Maritime English lessons are indexed to V. I. Bobrovsky, *Business English for Seafarers*, 3rd revised edition (1984), with printed-page references and original practice prompts.
- General English activities follow the structure of R. E. Musagulova and I. A. Chernichenko, *English Language: Collection of Tests and Assessment Tasks for the Textbook English for Seafarers* (2019): four multiple-choice unit blocks and Assignments 1–15.
- The 2019 source is a scanned 49-page PDF. The catalogue contains source-derived activity descriptions and printed-page references, not a full verbatim transcription of every test item. The scan does not supply an answer key; the app does not invent correct options or scores.
- OCR-sensitive exercise wording must be checked against the original scan before being used as a verbatim question bank.
- Bobrovsky's 1984 material is historical language-learning content, not current operational or regulatory guidance. Verify current requirements against applicable IMO instruments, law, vessel SMS and approved manuals.

## Active application files
- `index.html`
- `app-v3.3.0.js`
- `sw-v3.3.0.js`
- `language_questions.v3.1.1.json`
- `study-library.js`
- `study-library.json`

Older unversioned and prior versioned assets are retained for traceability and are not the active entry-point scripts.

## Offline and local data
The Service Worker precaches the active application, question bank and Study Library catalogue. The Study Library fetches its JSON catalogue and caches it through the active Service Worker. Existing interview selections, session state and JSON backup/import remain handled by the interview application.
