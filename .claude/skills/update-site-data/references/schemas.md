# Data File Schemas

Schemas and examples for every file under `data/`. Optional fields are marked; each file is rendered by the matching `js/*.js` module.

> **Note:** These schemas describe the template as shipped. If the site has been redesigned (via `/setup-site` or manually), the live `data/*.json` files and `js/*.js` renderers are the ground truth. When they diverge from this file, follow the code and update this file to match.

## data/profile.json — name, bio, links

Object. Rendered by `js/profile.js` (also sets the page title, nav name, and footer); `researchOverview` is rendered separately by `js/research_overview.js` into `research.html`; `email`/`links` are also rendered by `js/contact.js` (the homepage Contact section — no separate data file).

```json
{
  "name": "Dr. Jane Placeholder",
  "title": "Assistant Professor of Something Interesting",
  "affiliation": "University of Somewhere",
  "photoPath": "./assets/images/headshot.svg",
  "bio": [
    "Short intro paragraph for the About section."
  ],
  "researchOverview": [
    "<strong>Research Area One.</strong> A longer paragraph describing this research area, shown on research.html (not the About page).",
    "<strong>Research Area Two.</strong> Another paragraph."
  ],
  "topics": ["Topic One", "Topic Two", "Topic Three"],
  "methods": ["Method One", "Method Two"],
  "email": "jane[at]example.edu",
  "links": [
    { "label": "Google Scholar", "url": "https://scholar.google.com/...", "icon": "fa-brands fa-google-scholar" },
    { "label": "GitHub", "url": "https://github.com/...", "icon": "fa-brands fa-github" }
  ]
}
```

- `bio` is an array of paragraphs — keep this short; it's the About-page intro only.
- `researchOverview` is an array of paragraphs (same HTML conventions as `bio`) rendered at the top of `research.html`, above "Ongoing Projects". Use this for longer descriptions of research areas/agendas so the About page stays short and the "Research interests" block sits close to the top.
- Optional: `photoPath` (omit to render without a photo).
- `topics` renders as the "Research interests" columns on the About section (3 columns matches the current layout best; `js/profile.js` renders however many are given). `methods` renders as the "Methods" line beneath.
- `email` is deliberately obfuscated (e.g. `name[at]domain.edu`) to avoid spam bots; it is NOT used as a `mailto:` link. Put a real `mailto:` in `links` instead if you want a clickable email.
- `links[].icon` is a Font Awesome / Academicons class string, rendered as a circular icon button.

## data/publications.json — published papers

Array, ordered by year (newest first). On the homepage, rendered together with `data/working_papers.json` as one "Publications" section (`js/publications_home.js`, merged and re-sorted by year); `js/publications.js` is kept for a dedicated/standalone use if ever needed.

```json
{
  "title": "A very important finding about an interesting phenomenon",
  "authors": "Jane Placeholder, Collaborator One, Collaborator Two",
  "publication": "Journal of Important Findings",
  "year": "2025",
  "url": "https://doi.org/10.0000/example.2025",
  "pdfPath": "./docs/publications/2025_Placeholder_ImportantFinding/2025_Placeholder_ImportantFinding.pdf",
  "bibPath": "./docs/publications/2025_Placeholder_ImportantFinding/cite.bib"
}
```

- `year` is a string. `url` is the canonical DOI/publisher link.
- Optional: `pdfPath`, `bibPath` (links only render when present).
- Shared-first-authorship is marked with `†` after author names.

## data/working_papers.json — preprints / under review

Array, newest first. On the homepage, merged into the "Publications" section alongside `data/publications.json` (see above). `js/working_papers.js` is kept for a dedicated/standalone use if ever needed.

```json
{
  "title": "A new preprint that is currently under review",
  "authors": "Jane Placeholder, Collaborator Three",
  "url": "https://doi.org/10.48550/arXiv.0000.00000",
  "id": "modal_placeholder_preprint",
  "pdfPath": "./docs/publications/0_Placeholder_NewPreprint/0_Placeholder_NewPreprint.pdf",
  "bibPath": "./docs/publications/0_Placeholder_NewPreprint/cite.bib"
}
```

- `id` is a unique identifier: `modal_[lowercase_short_identifier]` (author name + key title word).
- Optional: `pdfPath`, `bibPath`, `publication` (status note, e.g. `"Under review at Journal X"`).

## data/news.json — news items

Array of year groups, newest year first; items within a year are newest first. Rendered by `js/news.js`.

```json
{
  "year": "2026",
  "items": [
    {
      "type": "Preprint",
      "htmltext": "New preprint: <a href='https://doi.org/...' target='_blank'>Paper Title</a>."
    }
  ]
}
```

- `type` is one of: `Publication`, `Preprint`, `Talk`, `Award`, `Media`, `Tool`, `General`.
- `htmltext` conventions: single-quoted HTML attributes; links as `<a href='URL' target='_blank'>`; `<em>` for venues; `<code>` for software names. 1–2 sentences, professional tone, emojis only for big milestones.
- Per-type patterns:
  - Publication: `Our paper <a>Title</a> was published in <em>Journal</em>.`
  - Preprint: just the linked title: `New preprint: <a>Title</a>.`
  - Talk: `Gave an invited talk at <a>Event</a>...` or `...accepted for a poster/talk at <a>Conf</a>.`
  - Award: `Honored to receive [award] from <a>Org</a>.`
  - Media: `<a>Outlet</a> covered our paper <a>Title</a>.`
  - Tool: `Created <a><code>name</code></a> — description.`

## data/cv.json — academic CV

Object with `pdfPath` (optional, `null` if no PDF yet — no placeholder text is shown when absent) and a `sections` array, each `{heading, entries}`. Rendered by `js/cv.js` into `cv.html`.

```json
{
  "pdfPath": null,
  "sections": [
    {
      "heading": "Positions",
      "entries": [
        {
          "period": "10/2025 \u2013 present",
          "title": "Research Associate",
          "institution": "Department of Example, University of Somewhere",
          "note": "Optional extra detail"
        }
      ]
    }
  ]
}
```

- Each entry's fields are all optional: `period` (left column), `title`, `institution`, `note`, `links` (array of `{label, url}`, same convention as `teaching.json`'s `links`), `pdfPath` (makes `title` a link, e.g. for a Teaching entry's syllabus, or a publication's DOI/URL) — shown in that order. An entry with no `period` (e.g. a membership) simply omits the left column.
- A section with an empty `entries` array is skipped.
- Conference talks and invited presentations live directly in a `sections` entry here — conventionally headed `"Conference Presentations & Invited Talks"` — using the same `{period, title, institution}` shape (`institution` holds the location/venue). There is no separate talks data file; `data/cv.json` is the single source of truth for talks.
- Publications and Teaching are NOT duplicated as `sections` entries — `js/cv.js` fetches `data/publications.json` + `data/working_papers.json` (merged/sorted newest-first, same as the homepage) and `data/teaching.json` live, and renders them as two additional cv-sections: "Publications" is inserted right after "Degrees", and "Teaching" is appended at the very end. Edit those data files (or the matching dedicated page) to change what appears on the CV — don't add publication/teaching entries directly into `cv.json`.

## data/software.json — software and tools

Array. Rendered by `js/software.js`.

```json
{
  "title": "example-package",
  "description": "A Python package that does something useful from the command line.",
  "href": "https://github.com/username/example-package"
}
```

## data/ongoing_projects.json — ongoing projects

Array. Rendered by `js/ongoing_projects.js` into `research.html` (nav label "Research").

```json
{
  "title": "A large ongoing research project",
  "description": "A multi-year effort to understand an important phenomenon."
}
```

## data/teaching.json — courses taught

Object with `institution` and a `courses` array (newest first). Rendered by `js/teaching.js`.

```json
{
  "institution": "University of Somewhere",
  "courses": [
    {
      "title": "Introduction to Interesting Things",
      "role": "Instructor",
      "term": "Spring 2026",
      "description": "An undergraduate introduction to the field.",
      "pdfPath": "./docs/teaching/Seminarplan_Interesting.pdf",
      "evaluation": [
        { "label": "Overall Impression", "score": 1.5 }
      ],
      "links": [
        { "label": "Student booklet (PDF)", "url": "./docs/teaching/Booklet_Interesting.pdf" },
        { "label": "Student booklet (online)", "url": "https://example.com/booklet" }
      ]
    }
  ]
}
```

- Optional: `description`, `pdfPath` (links the course title to its syllabus PDF), `evaluation` (array of `{label, score}`; a `score` triggers the "1 (best) – 5 (worst)" footnote), `links` (array of `{label, url}` for extra course materials — e.g. a student-produced booklet or external resource — rendered under the course using the same style as paper PDF/BibTeX links).
- A `*` in `title` triggers the "Newly developed course" footnote.

## docs/publications/ directory convention

Each paper has a directory under `docs/publications/` containing its PDF and a `cite.bib`:

- **Working papers (unpublished):** `0_LastName_ShortTitle/` (the `0` prefix means unpublished)
- **Published papers:** `YYYY_LastName_ShortTitle/` (year prefix)
- `ShortTitle` = first 2–3 significant title words, no spaces (e.g., `ImportantFinding`)
