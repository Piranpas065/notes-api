-- Week 15 Day 2: CRUD + constraints

-- 1. User 1 notes, latest first
SELECT * FROM notes WHERE user_id = 1 AND is_archived = FALSE ORDER BY created_at DESC;

-- 2. Search title
SELECT id, user_id, title
FROM notes
WHERE title ILIKE '%react%';

-- 3. Page 2, 10 per page
SELECT *
FROM notes
ORDER BY created_at DESC
LIMIT 10
OFFSET 10;

-- 4. Update note title
SELECT id, title, updated_at FROM notes WHERE id = 2;
UPDATE notes
SET title = 'Weekly grocery list', updated_at = NOW()
WHERE id = 2;

-- 5. Delete note
DELETE FROM notes WHERE id = 25;

-- 6. Duplicate email (error expected)
INSERT INTO users (name, email)
VALUES ('Kumar', 'arun@example.com');

-- 7. NULL name (error expected)
INSERT INTO users (name, email)
VALUES (NULL, 'test@example.com');
