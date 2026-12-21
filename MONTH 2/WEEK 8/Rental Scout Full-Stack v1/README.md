# Rental Scout Full-Stack v1

Rental Scout is a full-stack rental browsing application. Visitors can search rental properties, view details, create an account, and log in. Logged-in users can save rentals and manage them from a private dashboard.

## Features

- Browse rental listings
- Search by location
- Filter by maximum monthly rent
- View individual rental details
- Create an account
- Log in and log out
- Maintain a session after browser refresh
- Save rental listings
- Remove saved listings
- View a private saved-rentals dashboard
- Keep each user's saved listings separate
- Display loading, empty, validation, and error states
- Responsive layout for desktop and mobile

## Technology

### Frontend

- React
- Vite
- React Router
- CSS

### Backend

- Node.js
- Express
- PostgreSQL
- `pg`
- `bcrypt`
- `express-session`

## Project Structure

```text
Rental Scout Full-Stack v1
├── backend
│   ├── db.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── database
│   ├── schema.sql
│   └── seed.sql
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── project-plan.md
└── README.md
```

## Requirements

Install these tools before running the project:

- Node.js
- npm
- PostgreSQL 17 or another compatible PostgreSQL version

## Database Setup

From the project root, create the database:

```cmd
psql -U postgres -c "CREATE DATABASE rental_scout;"
```

Create the tables:

```cmd
psql -U postgres -d rental_scout -f "database/schema.sql"
```

Insert the sample listings once:

```cmd
psql -U postgres -d rental_scout -f "database/seed.sql"
```

## Backend Setup

Open CMD in the project root:

```cmd
cd backend
npm install
copy .env.example .env
```

Open `.env` and replace the placeholder values with your local PostgreSQL settings:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=rental_scout
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
SESSION_SECRET=replace_with_a_long_random_value
```

Start the backend:

```cmd
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

## Frontend Setup

Open a second CMD window:

```cmd
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in CMD, usually:

```text
http://localhost:5173
```

## Main API Routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Check the backend |
| GET | `/api/db-health` | Public | Check PostgreSQL |
| GET | `/api/listings` | Public | Get and filter listings |
| GET | `/api/listings/:id` | Public | Get one listing |
| POST | `/api/auth/signup` | Public | Create an account |
| POST | `/api/auth/login` | Public | Log in |
| GET | `/api/auth/me` | Protected | Get the current user |
| POST | `/api/auth/logout` | Protected | Log out |
| GET | `/api/saved-listings` | Protected | Get saved rentals |
| POST | `/api/saved-listings/:listingId` | Protected | Save a rental |
| DELETE | `/api/saved-listings/:listingId` | Protected | Remove a saved rental |

## Security Notes

- Passwords are hashed using `bcrypt`.
- The original password is never stored.
- Protected routes use the session user ID.
- The browser never sends a `user_id` for ownership.
- Database queries use parameterized SQL values.
- `.env` is ignored by Git.
- REST Client files containing local test passwords are ignored by Git.

## Current Scope

This is version 1 of Rental Scout. Property comparison remains an optional future feature.