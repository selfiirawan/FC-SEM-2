# Event Booking API

A REST API for venues, events, users and bookings, built with Express, MongoDB and JWT.

## How to run

1. Install the packages:

   ```bash
   npm install
   ```

2. Create a `.env` file in `CS/backend`:

   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET_KEY=your_secret_key
   ```

3. Add the sample data (this deletes the old data first):

   ```bash
   npm run seed
   ```

4. Start the server:

   ```bash
   npm start
   ```

The API runs at `http://localhost:3000`.

## Sample accounts

| Name         | Email               | Password      | Role  |
| ------------ | ------------------- | ------------- | ----- |
| Admin        | `admin@example.com` | `admin123`    | admin |
| Aisha Rahman | `aisha@example.com` | `password123` | user  |
| Ben Tan      | `ben@example.com`   | `password123` | user  |

## Routes

For protected routes, send the token from login as a Bearer Token.

| Method | Route            | Who can use it                           |
| ------ | ---------------- | ---------------------------------------- |
| POST   | `/user/register` | Anyone                                   |
| POST   | `/user/login`    | Anyone                                   |
| GET    | `/user/me`       | Logged in                                |
| GET    | `/venues`        | Anyone                                   |
| GET    | `/venues/:id`    | Anyone                                   |
| POST   | `/venues`        | Admin                                    |
| PUT    | `/venues/:id`    | Admin                                    |
| DELETE | `/venues/:id`    | Admin                                    |
| GET    | `/events`        | Anyone                                   |
| GET    | `/events/:id`    | Anyone                                   |
| POST   | `/events`        | Admin                                    |
| PUT    | `/events/:id`    | Admin                                    |
| DELETE | `/events/:id`    | Admin                                    |
| GET    | `/bookings`      | Logged in (own bookings; admin sees all) |
| GET    | `/bookings/:id`  | Owner or admin                           |
| POST   | `/bookings`      | Logged in                                |
| PUT    | `/bookings/:id`  | Owner only                               |
| DELETE | `/bookings/:id`  | Owner or admin                           |

### Event filters

- `/events?category=Music`
- `/events?venue=<venueId>`
- `/events?from=2027-02-01&to=2027-02-28`
