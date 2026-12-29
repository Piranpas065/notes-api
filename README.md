# Notes API

A REST API for personal notes. Users register, log in, and can see and change only their own notes. Admins can list all users.

## Tech stack

- Node.js, Express 5, TypeScript
- PostgreSQL with Prisma ORM 7
- Zod for request validation
- bcrypt for password hashing, JWT for access tokens
- Swagger UI for API docs

## Features

- Register, login, token refresh and logout
- Create, read, update and delete notes, with search, tag filter, sorting and pagination
- Comments and tags on notes
- Bulk archive in one transaction: all the notes are archived, or none
- Owner checks on every note route
- `USER` and `ADMIN` roles

## Setup

You need Node.js and Docker.

1. Start PostgreSQL. Replace `PASSWORD` with your own password.

   ```bash
   docker run --name notes-postgres -e POSTGRES_PASSWORD=PASSWORD -p 5432:5432 -d postgres:17
   ```

2. Install the packages.

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`. Put your database password in `DATABASE_URL`, and a random value in `JWT_SECRET`:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. Create the tables, generate the Prisma client and add sample data.

   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

5. Start the server.

   ```bash
   npm run dev
   ```

The API runs at `http://localhost:3000/api/v1`. The docs are at `http://localhost:3000/api/v1/docs`. `GET /health` returns `503` when the database is down.

The seed adds these users for local testing only. The password for all of them is `practice123`.

| Email | Role |
|---|---|
| `anu@test.com` | `USER` |
| `priya@test.com` | `USER` |
| `ravi@test.com` | `USER` |
| `admin@test.com` | `ADMIN` |

## Tests

The tests use their own database, because they delete all users before each test. They stop if the database name does not end with `_test`.

1. Create the database.

   ```bash
   docker exec -it notes-postgres createdb -U postgres notes_test
   ```

2. Copy `.env.test.example` to `.env.test`. Put in your database password and a `JWT_SECRET` of at least 32 characters.

3. Create the tables, then run the tests.

   ```bash
   npm run test:migrate
   npm test
   ```

## Routes

All paths start with `/api/v1`.

| Method | Path | Who can use it |
|---|---|---|
| POST | `/auth/register` | Anyone |
| POST | `/auth/login` | Anyone |
| POST | `/auth/refresh` | Anyone with a valid refresh token cookie |
| POST | `/auth/logout` | Anyone |
| GET | `/auth/me` | Logged-in user |
| GET, POST | `/notes` | Logged-in user, own notes |
| GET, PUT, PATCH, DELETE | `/notes/:id` | Note owner |
| POST | `/notes/bulk-archive` | Owner of all the notes |
| GET, POST | `/notes/:id/comments` | Note owner |
| GET | `/admin/users` | Admin |

## Auth flow

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant D as Database

    C->>A: POST /auth/login (email, password)
    A->>D: Find user by email
    A->>A: bcrypt.compare
    A->>D: Save hash of refresh token
    A-->>C: Access token (15 min) and refresh token cookie (7 days)

    C->>A: GET /notes with Bearer access token
    A->>A: Check signature and expiry
    A->>D: Find notes of this user
    A-->>C: 200 with own notes

    Note over C,A: The access token expires
    C->>A: GET /notes with expired token
    A-->>C: 401

    C->>A: POST /auth/refresh (cookie)
    A->>D: Revoke old refresh token and save new one
    A-->>C: New access token and new cookie

    C->>A: POST /auth/logout (cookie)
    A->>D: Revoke refresh token
    A-->>C: 204 and cookie cleared
```

## Security choices

- Passwords are hashed with bcrypt (cost 12). The hash is never returned.
- Login gives the same error for a wrong email and a wrong password.
- The database stores only a SHA-256 hash of each refresh token.
- The refresh token is in an `httpOnly` cookie, so JavaScript cannot read it.
- A refresh token works once. Using it revokes it and creates a new one.
- The user id comes from the access token, never from the request body.
- A note that belongs to another user returns `404`, so its existence is not revealed.
- Logs never contain passwords, tokens or cookies. A `500` response shows only a general message and a `requestId`. The stack trace is in the log under the same ID.
- Access tokens are not stored, so one can still work for up to 15 minutes after logout.
