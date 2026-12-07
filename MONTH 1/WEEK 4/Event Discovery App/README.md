# Gatherly - Event Discovery App

Gatherly is a responsive event discovery experience built with React. Users can browse curated events, search and filter the collection, open event details, save favourites, and complete a demo registration flow.

## Features

- Responsive landing page with featured events and categories
- Search events by name or location
- Filter events by category
- Dynamic event detail routes
- Save and remove favourite events
- Saved events persist with `localStorage`
- Registration form with validation and confirmation state
- Helpful empty, error, and not-found states
- Keyboard-friendly controls and accessible labels

## Built with

- React 19
- React Router
- Vite
- JavaScript and JSX
- CSS
- Local mock data

## Run locally

```bash
npm install
npm run dev
```

Open the local address shown by Vite.

## Production check

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
src/
  components/    Shared layout and event cards
  data/          Local event data
  pages/         Route-level pages
  App.jsx        Routes and shared saved-event state
  App.css        Application styles
```

## Notes

This is a frontend portfolio project. Event information is local mock data, registration is a UI demonstration, and no personal information is sent to a server.
