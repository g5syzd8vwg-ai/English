# Maritime English Interview PWA — v1.4.1

A browser-based question navigator and auditor reference tool. It is an interview aid, not a candidate test or automated assessment system.

## Included
- 1,205 question records with 1,205 distinct English prompts, Russian translations, role/category metadata and auditor-only guidance.
- Separate correct-answer criteria and illustrative candidate-answer examples for every question.
- Rank and category filters, full-text search across English, Russian, IDs and key terms.
- Random sessions without repeats within the active session.
- Manual auditor selection, select-visible, clear-selection and selected-question sessions.
- Previous / next / skip / shuffle remaining.
- Local persistence of filters, selections and active session using browser localStorage.
- JSON backup and restore for local preferences, selected IDs, active session and history.
- Installable PWA manifest and versioned service-worker cache with offline app shell.
- Responsive desktop and mobile layouts.

## Deploy
The repository is configured for GitHub Pages at https://g5syzd8vwg-ai.github.io/English/.
After a commit to main, allow GitHub Pages to complete deployment, then reload the page. If an older version remains cached, close the installed app and reload once online.

## Run locally
Run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

## Data and privacy
No candidate personal data, answers, grades, audio or speech transcripts are collected. Selections and current session are stored locally in the browser. Backup JSON contains local app state and question IDs, not encrypted content.

## Question bank and Auditor Guide
The bank contains 1,205 records with distinct English prompts. Each prompt has a Russian translation, auditor hint, key terms, separate correct-answer criteria and an illustrative English candidate answer. The example is not a mandatory script; accept any answer that covers the required points. Rank eligibility is preserved from the existing bank.

For the 890 replacement prompts, answer criteria are linked to the task and example answers refer to the relevant equipment, operation or scenario. These are structured editorial prompts, not a substitute for professional review. The complete question bank remains an editorial draft and requires review by qualified maritime subject-matter experts before operational use. Technical details, limits and procedures must be checked against the vessel's SMS, approved manuals, maker instructions and applicable regulations.

## Interviewer-only scope
The PWA is a navigator and reference tool for the interviewer. It does not score candidates, generate pass/fail decisions, analyse speech, record audio or transcribe answers.
