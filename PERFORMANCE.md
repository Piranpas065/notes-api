# Performance

## Latest 20 notes of a user

Data: 100,015 notes, about 1,000 per test user. PostgreSQL 17, local Docker.

Query:

    SELECT * FROM notes WHERE user_id = 13
    ORDER BY created_at DESC LIMIT 20;

| | Before | After |
|---|---|---|
| Index | (user_id) | (user_id, created_at) |
| Scan | Bitmap index scan + sort | Index scan backward |
| Rows read | 1,000 | 20 |
| Median time (3 runs) | 0.92 ms | 0.03 ms |

### Why is it faster?

The database does not need to read all 1,000 notes of the user. The new index
already keeps each user's notes in `created_at` order, so it reads only the
latest 20 and does not need to sort.

### Cost of the index

- It uses disk space: 3,104 kB for this index.
- Every insert must also update the index, so writes become a little slower
  (not measured here).
