# Rental Scout

Rental Scout is a responsive rental discovery interface built as a Week 4 React capstone. Users can browse local rental homes, filter listings, open property details, save favourites, and complete a demonstration inquiry flow.

## Features

- Search by Bengaluru location
- Filter by property type and maximum monthly rent
- Responsive rental card layout
- Dynamic property routes using route parameters
- Detailed property information and amenities
- Saved homes persisted with `localStorage`
- Controlled inquiry form with validation and confirmation
- Empty, invalid-property, and unknown-route states
- Responsive layouts for desktop, tablet, and mobile

## Built with

- React
- Vite
- React Router
- JavaScript and JSX
- CSS
- Local mock data

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/   Shared layout and rental card components
  data/         Local rental listing data
  pages/        Browse, details, saved, inquiry, about, and 404 pages
  App.jsx       Routes and shared saved-rental state
  App.css       Responsive application styles
```

## Demo limitations

This is a frontend-only learning project. It does not include authentication, a database, payments, or real property-owner messaging. Inquiry submissions show a local confirmation, and saved homes are stored only in the current browser.
