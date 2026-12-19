# Maritime English Auditor PWA — v4.0.0

## Purpose
A practical auditor tool for interviewing seafarers in English and recording evidence of spoken-English ability. It supports both everyday conversation and professional maritime workplace topics.

## Active question bank
- **64 curated questions** across six categories: everyday conversation, work/vessel experience, bridge/navigation, deck/cargo/mooring, engine department, and safety/emergency communication.
- Each active question has a concise English prompt, Russian translation, question-specific answer focus, illustrative model answer, follow-up prompt and auditor instruction.
- Questions are short and direct, one communication purpose at a time. Near-duplicate yes/no variants and artificial context suffixes are excluded.
- Rank filters apply to professional topics; everyday questions are available to all ranks.
- The former 1,044-question v3.1.1 bank and 1,205-question legacy bank remain in the repository for traceability, but are not mixed into v4.0.0 interview sessions. Earlier audits found repeated/mismatched answer guides and grammatical/translation defects. They must not be described as validated.

## Interview and assessment workflow
1. Select rank, category, interview length and question mix.
2. Ask the English question; the Russian translation is available to the auditor.
3. Open the auditor-only guide to see answer focus, sample answer and follow-up.
4. Record the candidate's actual answer and optional technical-content note.
5. Rate six language dimensions manually: comprehension, grammar, vocabulary, fluency, intelligibility and interaction.
6. The application calculates an indicative CEFR band from the average rating (A1–C1). This is an interview estimate, not a certified CEFR examination.

Technical correctness is recorded separately and is not included in the English-language rating. The application does not record audio, transcribe speech or automatically judge a candidate's spoken performance. The auditor must base ratings on observed evidence; typed notes alone cannot establish pronunciation or fluency.

## Assessment scale
1. Very limited
2. Basic
3. Functional
4. Confident
5. Advanced

The app provides descriptors for each dimension and an indicative CEFR estimate. The result should be supported by examples from the interview and interpreted in light of the interview conditions.

## Technical and source boundaries
Questions are interview prompts, not operational instructions or a complete technical examination. IMO SMCP informs maritime communication terminology and functions; the IMO multilingual glossary supports terminology control. Interview-technique and interview-preparation sources inform direct questioning, follow-up and evidence-based answer structure. Technical answer expectations must be checked against current applicable requirements, the vessel SMS, approved manuals and manufacturer documentation.

The original source files and historical question banks are retained separately. The active 64-question set is a controlled editorial release, not a claim that every historical question has been validated.

## Active files
- `index.html`
- `app-v4.0.0.js`
- `sw-v4.0.0.js`
- `question_bank.v4.0.0.json`
- `manifest.webmanifest`
- `icon.svg`

## Data and offline use
Interview responses, ratings and notes are stored locally in the browser. Use Export report for a JSON interview report and Backup for a restorable local backup. The PWA caches the active app and question bank for offline use. Export backups before clearing browser data or changing devices.
