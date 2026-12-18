# Sikkim Culture Preservation

A React and Vite web application for exploring the monasteries, history, and cultural heritage of Sikkim. The project presents monastery information in a searchable catalog and provides detailed views, event summaries, embedded monastery views, and map links.

## Features

- Browse featured monasteries on the home page
- Search monasteries by name or state
- View monastery descriptions, locations, events, and embedded views
- Open Google Maps locations for individual monasteries
- Read selected page content aloud with browser text-to-speech
- Explore an animated map popup on the home page
- Navigate through responsive pages using React Router
- Use Vite PWA configuration for app metadata and icons

## Tech Stack

- React 19
- React Router 7
- Vite 7
- React Calendar
- Vite PWA
- ESLint 9

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL printed by Vite in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
src/
├── components/       Reusable navigation, map, footer, and text-reader components
├── data/             Monastery and event data
├── pages/            Home, catalog, details, about, and contact pages
├── styles/           Page and component styles
├── App.jsx           Application routes and shared layout
└── main.jsx          React entry point
public/
└── images/           Monastery and page imagery
```

## Data and External Services

Monastery content is stored in `src/data/monasteries.json`. The details page uses embedded third-party content and Google Maps, so those views require an internet connection and may depend on the provider's browser policies.

The page reader uses the browser's Web Speech API. Available voices and speech support vary by browser and operating system.

## Production Build

Create an optimized build:

```bash
npm run build
```

The generated files are written to `dist/`. Preview the build with:

```bash
npm run preview
```

## Notes

- The contact form currently provides a front-end interface only and does not submit to a backend.
- PWA metadata is configured in `vite.config.js`. Service-worker registration is currently commented out in `src/main.jsx`.
