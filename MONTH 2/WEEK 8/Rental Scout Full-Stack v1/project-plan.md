# Rental Scout Full-Stack v1

## Project Goal

Rental Scout helps people looking for rental properties to find suitable homes easily by allowing them to search, filter, and save rental properties based on their budget, preferred location, and requirements.

## User Stories

1. As a visitor, I want to browse rental listings so that I can find a suitable home.
2. As a visitor, I want to view a rental's details so that I can understand the property.
3. As a logged-in user, I want to save a rental so that I can find it later.
4. As a logged-in user, I want to view my saved rentals in a private dashboard.

## MVP Features

### Required Features

- Browse rental listings
- View one rental's details
- Search by location
- Filter by maximum monthly rent
- Sign up, log in, and log out
- Save and remove saved rentals
- View saved rentals in a private dashboard
- Show loading, empty, validation, and error messages

### Optional Features

- Compare multiple properties

## Page Plan

| Page                | Route           | Purpose                                      |
| ------------------- | --------------- | -------------------------------------------- |
| Listings page       | `/`             | Show all rentals with search and filters     |
| Rental details page | `/listings/:id` | Show complete information about one rental   |
| Signup page         | `/signup`       | Allow a visitor to create an account         |
| Login page          | `/login`        | Allow an existing user to log in             |
| Dashboard page      | `/dashboard`    | Allow a logged-in user to view saved rentals |

## Database Schema

### users

| Column        | Data Type    | Rule                 |
| ------------- | ------------ | -------------------- |
| id            | SERIAL       | Primary key          |
| name          | VARCHAR(100) | Required             |
| email         | VARCHAR(255) | Required and unique  |
| password_hash | TEXT         | Required             |
| created_at    | TIMESTAMP    | Default current time |

### listings

| Column       | Data Type      | Rule                        |
| ------------ | -------------- | --------------------------- |
| id           | SERIAL         | Primary key                 |
| title        | VARCHAR(150)   | Required                    |
| description  | TEXT           | Required                    |
| location     | VARCHAR(150)   | Required                    |
| monthly_rent | NUMERIC(10, 2) | Required and greater than 0 |
| bedrooms     | INTEGER        | Required and 0 or greater   |
| image_url    | TEXT           | Optional                    |
| created_at   | TIMESTAMP      | Default current time        |

### saved_listings

| Column     | Data Type | Rule                              |
| ---------- | --------- | --------------------------------- |
| id         | SERIAL    | Primary key                       |
| user_id    | INTEGER   | Required; references users(id)    |
| listing_id | INTEGER   | Required; references listings(id) |
| created_at | TIMESTAMP | Default current time              |

Unique combination: (`user_id`, `listing_id`)

## API Route Plan

| Method | Route | Purpose | Access |
|---|---|---|---|
| GET | `/api/listings` | Get all listings with optional filters | Public |
| GET | `/api/listings/:id` | Get one listing | Public |
| POST| `/api/auth/signup` | Create a user account | Public |
| POST | `/api/auth/login` | Log in a user | Public |
| GET | `/api/auth/me` | Get the current user | Protected |
| POST| `/api/auth/logout` | Log out the current user | Protected |
| GET | `/api/saved-listings` | Get the current user's saved listings | Protected |
| POST | `/api/saved-listings/:listingId` | Save one listing | Protected |
| DELETE | `/api/saved-listings/:listingId` | Remove one saved listing | Protected |