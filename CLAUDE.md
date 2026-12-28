# Academic Website Template

A JSON-driven personal academic website: vanilla HTML/CSS/JS, no build step, deployable to GitHub Pages as-is.

## Architecture (the one rule that matters)

**Content lives in `data/*.json`, never in HTML.** Each section of `index.html` is rendered client-side by a matching `js/*.js` module via the `Site.load` helper in `js/utils.js`. A section whose data file is missing, empty, or malformed hides itself silently.

| Section | Page | Data file(s) | Renderer |
| --- | --- | --- | --- |
| About/profile (+ research interests, publications/news teasers) | `index.html#about` | `data/profile.json` | `js/profile.js` |
| Publications (merged, newest-year-first) | `index.html#publications` | `data/publications.json` + `data/working_papers.json` | `js/publications_home.js` |
| News | `index.html#news` | `data/news.json` | `js/news.js` |
| Contact (email + link icons) | `index.html#contact` | `data/profile.json` | `js/contact.js` |
| Research (overview paragraphs + ongoing projects) | `research.html` | `data/profile.json` (`researchOverview`) + `data/ongoing_projects.json` | `js/research_overview.js` + `js/ongoing_projects.js` |
| Teaching | `teaching.html` | `data/teaching.json` | `js/teaching.js` |
| CV (sections incl. Conference Presentations & Invited Talks, + a live Teaching section) | `cv.html` | `data/cv.json` (+ `data/teaching.json`, read-only here) | `js/cv.js` |
| Software *(not currently linked from nav)* | — | `data/software.json` | `js/software.js` |

Schemas are documented in `.claude/skills/update-site-data/references/schemas.md`. If you change a schema or renderer, update that file in the same session.

## Conventions

- Entries in data files go newest-first; match each file's existing indentation.
- Local paths in data files use a `./` prefix (e.g., `./docs/publications/...`).
- Per-paper assets live in `docs/publications/0_LastName_ShortTitle/` (working papers) or `docs/publications/YYYY_LastName_ShortTitle/` (published), each with a `cite.bib` and the PDF.
- After editing any `data/*.json`, validate it: `python3 -m json.tool data/<file>.json`.

## Skills

- `/setup-site` — design/build the site from reference URLs, screenshots, or design notes (initial setup or redesign).
- `/update-site-data` — add/convert papers, news, talks, software, projects, teaching, or profile edits.
- `/preview-site` — validate data files, serve locally (`python3 -m http.server`), and verify sections render.

## Preview

`python3 -m http.server 8000` from the repo root, then open `http://127.0.0.1:8000/`. Opening `index.html` via `file://` will NOT work — `fetch` needs HTTP.
