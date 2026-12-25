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

SELECT note_id, COUNT(*) AS comment_count
FROM comments
GROUP BY note_id;


--Ovvoru user-kum evlo notes? Suresh-um varanum, adhigama irukkuravanga mudhalla
SELECT u.name, COUNT(n.id) AS note_count
FROM users u
LEFT JOIN notes n ON u.id = n.user_id
GROUP BY u.id
ORDER BY note_count DESC;

--Adhigama use aana 5 tags, evlo notes-la irukku nu count oda
SELECT
    tags.name,
    COUNT(note_tags.note_id) AS note_count
FROM tags
INNER JOIN note_tags
    ON tags.id = note_tags.tag_id
GROUP BY tags.id, tags.name
ORDER BY note_count DESC
LIMIT 5;

--3-ku mela comments irukkura notes: title + comment count
SELECT 
    notes.title, 
    COUNT(comments.id) AS comment_count
FROM notes
INNER JOIN comments ON notes.id = comments.note_id
GROUP BY notes.id, notes.title
HAVING COUNT(comments.id) > 3
ORDER BY comment_count DESC;

--Ovvoru month-um evlo notes create aachu, pazhaya month mudhalla
SELECT 
    EXTRACT(YEAR FROM notes.created_at) AS year,
    EXTRACT(MONTH FROM notes.created_at) AS month,
    COUNT(notes.id) AS note_count
FROM notes
GROUP BY year, month
ORDER BY year, month;

--oru note-um ezhuthaatha users-ah kandupidinga
SELECT * FROM users
WHERE id NOT IN (SELECT notes.user_id FROM notes);

--note-ah user-oda inaikkira condition. JOIN-la ON-ku piragu ezhuthuveengale, athe thaan.
SELECT * FROM users u
WHERE NOT EXISTS (
  SELECT 1 FROM notes n
  WHERE n.user_id = u.id
);

--CTE (WITH), ovvoru user-odaiya latest note

--CTE = oru query-oda result-ku thaalkaalika peyar vaikkirathu. Apram atha oru table maathiri use pannalaam. Antha oru query mudinja udane athu poidum. Subquery maathiri thaan, aana padikka easy.

--Rendu velai:

--CTE-la: ovvoru user-kum kadaisi note-oda date kandupidikkanum.
--Veliya: antha user + antha date ulla note-oda title-ah edukkanum.

WITH latest AS (
  SELECT user_id, MAX(created_at) AS last_date
  FROM notes
  GROUP BY user_id
)
SELECT u.name, n.title, n.created_at
FROM latest l
INNER JOIN notes n
  ON n.user_id = l.user_id AND n.created_at = l.last_date
INNER JOIN users u
  ON u.id = l.user_id
ORDER BY n.created_at DESC;

--indexing: ovvoru table-ku primary key, foreign key, unique key, index irukkum. Indexing-la oru column-ku index create pannina, athu query-ku speed-a kudukkum.
CREATE INDEX idx_notes_user_id ON notes(user_id);

SELECT notes.id, notes.title, COUNT(comments.id) AS comment_count
FROM notes
LEFT JOIN comments ON notes.id = comments.note_id
GROUP BY notes.id, notes.title
HAVING COUNT(comments.id) < 6
ORDER BY comment_count DESC;

SELECT
    users.name,
    COUNT(notes.id) AS note_count
FROM users
LEFT JOIN notes
    ON users.id = notes.user_id
GROUP BY users.id, users.name
HAVING COUNT(notes.id) < 6
ORDER BY note_count ASC;

SELECT
    notes.title,
    tags.name AS tag_name
FROM notes
LEFT JOIN note_tags ON notes.id = note_tags.note_id
LEFT JOIN tags ON note_tags.tag_id = tags.id;