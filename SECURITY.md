# Security checks

Attacks tried against my own local API on 2026-12-29 (Week 18 Day 2).

## Attacks

| Attack | Expected | Result | Why it is blocked |
|---|---|---|---|
| User A reads, updates or deletes User B's note (IDOR) | `404` | `404`, note unchanged in the database | Every note query checks `id` and `userId` |
| User A reads comments on User B's note | `404` | `404` | The note owner is checked before comments are loaded |
| Register with `role: "ADMIN"` | Created as `USER` | `201`, saved as `USER` | Zod removes unknown fields, and the controller picks only `name`, `email`, `password` |
| Update a note with `userId: 5` | Owner does not change | `200`, owner unchanged | Zod removes unknown fields, and the controller picks only `title`, `content` |
| Search for `' OR 1=1 --` | Treated as normal text | `200`, 0 notes | Prisma sends SQL and user input separately |
| Change the user ID inside the JWT payload | `401` | `401` | The signature no longer matches |
| Send a JWT with `alg: none` and no signature | `401` | `401` | `jwt.verify` rejects unsigned tokens |
| 11 failed logins in 15 minutes | `429` | `429` | `loginLimiter` allows 10 tries per 15 minutes |

## Fixes

No attack in the table worked, so no fix was needed for them.

While testing the body limit on Day 1, a body over 100kb returned `500`. It now returns `413`.

## Packages (`npm audit`)

4 high severity results. They come from two packages, both installed by the `prisma` CLI:

| Package | Problem | Effect on this app |
|---|---|---|
| `mysql2` | SQL injection | This app uses PostgreSQL, not MySQL |
| `effect` | Slow regex (ReDoS) | Used by the Prisma CLI config, not by API requests |

Decision: accepted for now. `npm audit fix --force` would move `prisma` from 7.10.1 to 8.0.1, which has breaking changes.

To do: run `npm audit` again when a new Prisma 7 version comes out.

## Secrets

- `.env` was never committed (`git log --all -- .env` shows nothing).
- The current `JWT_SECRET` and database password are not in any commit.
- If a secret is ever committed, change the secret. Deleting the file is not enough, because it stays in the Git history.
