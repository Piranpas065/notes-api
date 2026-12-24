-- Week 15 Day 3: tags, note_tags and comments sample data
-- Run this once, after seed.sql and after creating the 3 new tables.
-- BEGIN/COMMIT: if one INSERT fails, nothing is saved.

BEGIN;

INSERT INTO tags (name) VALUES
  ('react'),      -- 1
  ('javascript'), -- 2
  ('backend'),    -- 3
  ('database'),   -- 4
  ('personal'),   -- 5
  ('study'),      -- 6
  ('health'),     -- 7
  ('urgent');     -- 8, not used by any note on purpose

-- Notes 18, 22 and 26 have no tags on purpose
INSERT INTO note_tags (note_id, tag_id) VALUES
  (1, 1), (6, 1), (13, 1), (17, 1), (20, 1), (27, 1),
  (1, 2), (8, 2), (13, 2), (19, 2),
  (3, 3), (9, 3), (11, 3), (14, 3), (21, 3),
  (14, 4), (24, 4), (30, 4),
  (2, 5), (5, 5), (10, 5), (12, 5), (15, 5), (23, 5), (28, 5),
  (1, 6), (7, 6), (8, 6), (14, 6), (16, 6), (24, 6), (29, 6), (30, 6),
  (4, 7);

INSERT INTO comments (note_id, user_id, content, created_at) VALUES
  (1, 2, 'Very useful, thanks!', '2026-10-02 12:00+00'),
  (1, 3, 'Can you add useRef too?', '2026-10-03 09:00+00'),
  (1, 1, 'Sure, I will add it', '2026-10-03 10:00+00'),
  (1, 4, 'useEffect was confusing for me', '2026-10-04 08:30+00'),
  (1, 5, 'Nice summary', '2026-10-05 15:00+00'),
  (2, 4, 'Add eggs also', '2026-10-03 11:00+00'),
  (14, 5, 'Cursor is better for infinite scroll', '2026-11-08 12:00+00'),
  (14, 2, 'Offset is easier to understand', '2026-11-08 13:30+00'),
  (14, 1, 'Both have their uses', '2026-11-09 09:00+00'),
  (14, 3, 'Good example', '2026-11-10 10:00+00'),
  (17, 1, 'I prefer Next.js', '2026-11-16 15:00+00'),
  (17, 3, 'Start with React first', '2026-11-17 08:00+00'),
  (30, 2, 'Please add joins', '2026-12-21 11:00+00'),
  (30, 4, 'Easy to follow', '2026-12-21 14:00+00'),
  (30, 1, 'Joins coming soon', '2026-12-22 07:00+00');

COMMIT;
