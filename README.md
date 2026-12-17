# Maritime English Interview PWA — v1.1.0

A browser-based question navigator and auditor reference tool. It is not a candidate test or automated assessment system.

## Included
- 1,200 question records with English prompts, Russian translations, role/category metadata and auditor-only guidance.
- Rank and category filters, full-text search across English, Russian, IDs and key terms.
- Random sessions without repeats within the active session.
- Manual auditor selection, select-visible, clear-selection and selected-question sessions.
- Previous / next / skip / shuffle remaining.
- Local persistence of filters, selections and active session using browser localStorage.
- JSON backup and restore for local preferences, selected IDs, active session and history.
- Installable PWA manifest and service worker with versioned cache and offline app shell.
- Responsive desktop and mobile layouts.

## Deploy
The repository is configured for GitHub Pages at `https://g5syzd8vwg-ai.github.io/English/`.
The site must be served over HTTPS. After a commit to `main`, allow GitHub Pages to complete deployment, then reload the page. If an older version remains cached, close the installed app and reload the site once online.

## Run locally
Run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

## Data and privacy
No candidate personal data, answers, grades, audio or speech transcripts are collected. Selections and current session are stored locally in the browser. Backup JSON contains only local app state and question IDs, not encrypted content. Do not treat this backup as a secure archive.

## Editorial status
The 1,200-record bank remains an editorial draft. A mechanical audit has identified repeated question wording in the source bank; therefore the bank requires a full maritime subject-matter review before operational use. The UI and session tools are functional, but the bank should not be represented as 1,200 fully distinct, professionally validated questions. IMO material was used only as terminology reference; commercial use of IMO glossary content may require written permission. Questions should remain independently worded. Vessel-specific SMS and procedures take precedence.
