# CV Builder

A clean, minimal CV/résumé builder built with **React + Vite**, using **CSS Modules** for styling.

## Features

- **Tabbed interface** — Edit and Preview tabs
- **Per-section editing** — Each section (General, Education, Experience) can be independently edited and saved
- **Multiple entries** — Add/remove multiple education and experience entries
- **Global submit with validation** — The "Generate CV" button is disabled until all required fields are filled
- **Clean CV preview** — Formatted like a real résumé, print-ready with `@media print`
- **Print / Save as PDF** — One-click browser print from the preview

## Tech Stack

- React 18
- Vite 5
- CSS Modules (no CSS-in-JS, no utility frameworks)
- Google Fonts: Playfair Display + Source Sans 3

## Project Structure

```
cv-builder/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx                    # Root — CV state, tabs, global submit
    ├── components/
    │   ├── GeneralInfo.jsx        # Name, email, phone, location, summary
    │   ├── Education.jsx          # Multi-entry education section
    │   ├── Experience.jsx         # Multi-entry work experience section
    │   └── CvPreview.jsx          # Read-only, print-ready CV layout
    └── styles/
        ├── global.css             # CSS variables, reset, base
        ├── App.module.css         # App layout, tabs, submit button
        ├── Section.module.css     # Shared editor section styles
        └── CvPreview.module.css   # CV paper/print styles
```

## State Architecture

| State | Lives in | Passed via |
|---|---|---|
| CV data (general, educations, experiences) | `App.jsx` | Props down to each section |
| `isEditing` per section | Each section component | Local `useState` |
| `submitted`, `activeTab` | `App.jsx` | Local `useState` |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Vite — no configuration needed
4. Click **Deploy** ✓

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Build for Production

```bash
npm run build
npm run preview  # test the production build locally
```
