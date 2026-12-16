# Master Index — Starter Web App

A lightweight, bilingual (Urdu/English) trading-education library starter built with plain HTML, CSS and JavaScript. No build tools or paid APIs are required.

## Features in this starter
- Responsive home screen and five navigation destinations: Home, Learn, Search, Saved, Profile.
- One-click Urdu/English interface switch.
- Starter category library and sample lessons.
- Search across the included lesson titles, aliases and summaries.
- Bookmarks saved locally in the current browser using `localStorage`.
- Natural, muted colour palette and subtle CSS animations.
- Educational-risk notice.

## Project structure
```text
master-index/
├── index.html
├── README.md
├── .nojekyll
└── assets/
    ├── css/
    │   └── style.css
    ├── data/
    │   └── library.js
    ├── js/
    │   └── app.js
    └── img/
        └── favicon.svg
```

## Run locally
Open `index.html` in a modern browser. For a local web server, use VS Code Live Server or run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish on GitHub Pages
1. Create a new public repository named `master-index`.
2. Extract this ZIP file.
3. Upload the *contents* of the `master-index` folder to the repository root (so `index.html` is at the root).
4. Commit the files to the `main` branch.
5. In GitHub, open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then Save.
8. Wait for GitHub Pages to publish the site. The repository's Pages panel will show the live URL.

## Important limitations of version 0.1.0
- No authentication or cloud database yet.
- Bookmarks are stored only in the current browser/device and are not synced.
- The included lesson content is starter/demo content, not a complete or professionally reviewed trading curriculum.
- The full Master Index taxonomy, detailed bilingual lessons, original diagrams and advanced animations will be developed in later phases.
- Do not enter personal or financial account information into this starter.

## Adding lessons
Edit `assets/data/library.js`. Keep each lesson's `id` unique and provide:
`id`, `cat`, `en`, `ur`, `alt`, `summaryEn`, `summaryUr`, `bodyEn`, `bodyUr`, `keyEn`, `keyUr`.

## Editing the design
- Colours, layout, responsiveness and animations: `assets/css/style.css`
- Page structure: `index.html`
- Navigation, language toggle, search, bookmarks and lesson rendering: `assets/js/app.js`
- Categories and lesson content: `assets/data/library.js`
