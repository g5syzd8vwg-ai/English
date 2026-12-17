# Maritime English Interview PWA v1.0

A browser-based interviewer reference tool, not a candidate test or automated scoring system.

## Features
- 1,200 English prompts with Russian translations and unique IDs.
- Auditor-only guidance, key terms, concise answer examples and optional follow-up.
- Rank and topic filters; random sessions without repeats in the active session.
- Manual question selection, previous/next/skip/shuffle.
- Export of selected question IDs and active session IDs.
- Installable PWA shell with service-worker caching.

## Run locally
Run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`. For installation on a device, host over HTTPS.

## Important
The question bank is an initial editorial draft and requires review by a maritime subject-matter expert before operational use. The IMO glossary was used as terminology reference only; its copyright notice prohibits commercial use of glossary content without written IMO permission. Questions are independently phrased. Vessel-specific SMS and procedures take precedence.

This release does not record candidate details, grade candidates, use AI assessment, or record/recognise speech. The export currently backs up selected/session question IDs only.
