# Book Finder (React + CSS)

A simple Book Finder app using the Open Library Search API. This project is intended as a take-home UI challenge demo.

## Features
- Search books by title
- Shows cover image (when available), title, author(s), and first publish year
- Loading, error, and "no results" states
- "Load more" pagination (fetches next API page)
- Responsive plain-CSS UI

## Run locally (Vite)
1. `npm install`
2. `npm run dev`
3. Open http://localhost:5173 (or the URL the dev server prints)

## Deploy
- Easily deploy on CodeSandbox, StackBlitz, Netlify, or Vercel.
- To run in CodeSandbox: create a new sandbox (Vite + React) and paste these files.

## Notes
- API: https://openlibrary.org/search.json?title={query}&page={page}
- Cover images use `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`.
