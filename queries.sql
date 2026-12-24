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

-- week 15 day 3: joins
INSERT INTO notes (user_id, title)
VALUES (999, 'Ghost note');-- notes table la user_id, note title insert panrathu

SELECT id, user_id, title FROM notes WHERE user_id = 999;-- 1 row kaadum

SELECT * FROM users WHERE id=999;-- 0 rows kaadum bc ithu vera table la irukku, so foreign key constraint violation varum

ALTER TABLE notes
ADD CONSTRAINT notes_user_id_fkey
FOREIGN KEY (user_id) REFERENCES users(id);

--first join query
SELECT n.id, n.title, u.name
FROM notes n
INNER JOIN users u ON n.user_id = u.id;

--left join query
SELECT u.name, n.title
FROM users u
LEFT JOIN notes n ON u.id = n.user_id
ORDER BY u.id;

--left join 2 thadava
SELECT n.id, n.title, t.name AS tag
FROM notes n
LEFT JOIN note_tags nt ON n.id = nt.note_id
LEFT JOIN tags t ON nt.tag_id = t.id
ORDER BY n.id;

--inner join query
SELECT
    comments.*,
    users.name
FROM comments
INNER JOIN users
    ON comments.user_id = users.id
WHERE comments.note_id = 1
ORDER BY comments.created_at ASC;

SELECT n.id, n.title, STRING_AGG(t.name, ', ') AS tags
FROM notes n
LEFT JOIN note_tags nt ON n.id = nt.note_id
LEFT JOIN tags t ON nt.tag_id = t.id
GROUP BY n.id, n.title
ORDER BY n.id;

BEGIN;
DELETE FROM notes WHERE id = 1;
SELECT COUNT(*) FROM comments WHERE note_id = 1;
ROLLBACK;
SELECT COUNT(*) FROM comments WHERE note_id = 1;