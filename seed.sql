-- Week 15 Day 2: sample data (5 users, 30 notes)
-- Run this once, after schema.sql, on empty tables (user ids will be 1 to 5).
-- BEGIN/COMMIT: if one INSERT fails, nothing is saved.

BEGIN;

INSERT INTO users (name, email) VALUES
  ('Arun', 'arun@example.com'),
  ('Divya', 'divya@example.com'),
  ('Karthik', 'karthik@example.com'),
  ('Meena', 'meena@example.com'),
  ('Suresh', 'suresh@example.com'); -- Suresh has no notes on purpose

INSERT INTO notes (user_id, title, content, is_archived, created_at, updated_at) VALUES
  (1, 'React hooks basics', 'useState and useEffect', FALSE, '2026-10-02 09:00+00', '2026-10-02 09:00+00'),
  (2, 'Grocery list', 'Rice, dal, milk', TRUE, '2026-10-03 10:30+00', '2026-10-03 10:30+00'),
  (1, 'Express middleware order', 'logger, cors, json, routes', FALSE, '2026-10-05 08:15+00', '2026-10-05 08:15+00'),
  (3, 'Gym plan', 'Monday, Wednesday, Friday', FALSE, '2026-10-07 06:00+00', '2026-10-07 06:00+00'),
  (4, 'Book list', NULL, FALSE, '2026-10-09 18:45+00', '2026-10-09 18:45+00'),
  (1, 'Learn REACT router', 'Nested routes', FALSE, '2026-10-12 11:00+00', '2026-10-12 11:00+00'),
  (2, 'Exam timetable', 'Maths first', TRUE, '2026-10-15 07:20+00', '2026-10-15 07:20+00'),
  (3, 'TypeScript generics', 'Reusable types', FALSE, '2026-10-20 14:00+00', '2026-10-20 14:00+00'),
  (1, 'Zod schema notes', 'safeParse does not throw', FALSE, '2026-10-24 16:10+00', '2026-10-24 16:10+00'),
  (2, 'Birthday gift ideas', NULL, FALSE, '2026-10-28 19:30+00', '2026-10-28 19:30+00'),
  (1, 'Status codes', '200, 201, 400, 404, 500', FALSE, '2026-11-01 09:40+00', '2026-11-01 09:40+00'),
  (4, 'Trip to Kandy', 'Book train tickets', FALSE, '2026-11-03 12:00+00', '2026-11-03 12:00+00'),
  (3, 'Fix react key warning', 'Use a unique id as key', TRUE, '2026-11-05 15:25+00', '2026-11-05 15:25+00'),
  (1, 'Pagination notes', 'Offset vs cursor', FALSE, '2026-11-08 10:00+00', '2026-11-08 10:00+00'),
  (2, 'Dosa recipe', 'Soak rice overnight', FALSE, '2026-11-10 17:00+00', '2026-11-10 17:00+00'),
  (1, 'Interview questions', 'Practise REST and HTTP', FALSE, '2026-11-13 08:30+00', '2026-11-13 08:30+00'),
  (4, 'React vs Next.js', 'Library vs framework', FALSE, '2026-11-16 13:15+00', '2026-11-16 13:15+00'),
  (3, 'Bike service', NULL, TRUE, '2026-11-19 09:00+00', '2026-11-19 09:00+00'),
  (1, 'Jest mocking', 'Mock the API call', FALSE, '2026-11-22 11:45+00', '2026-11-22 11:45+00'),
  (2, 'Project ideas', 'Try building a react app', FALSE, '2026-11-26 20:00+00', '2026-11-26 20:00+00'),
  (1, 'Docker commands', 'docker ps, docker start', FALSE, '2026-12-01 09:10+00', '2026-12-01 09:10+00'),
  (3, 'Movie list', NULL, FALSE, '2026-12-03 21:00+00', '2026-12-03 21:00+00'),
  (4, 'Monthly budget', 'Rent, food, travel', FALSE, '2026-12-05 08:00+00', '2026-12-05 08:00+00'),
  (1, 'PostgreSQL data types', 'TEXT, INTEGER, BOOLEAN', FALSE, '2026-12-08 10:20+00', '2026-12-08 10:20+00'),
  (2, 'Call the dentist', NULL, TRUE, '2026-12-10 07:50+00', '2026-12-10 07:50+00'),
  (3, 'Git branch workflow', 'Branch, commit, push, PR', FALSE, '2026-12-12 14:30+00', '2026-12-12 14:30+00'),
  (1, 'React performance', 'memo and useMemo', FALSE, '2026-12-15 16:00+00', '2026-12-15 16:00+00'),
  (4, 'Garden tasks', 'Water the plants', FALSE, '2026-12-17 06:45+00', '2026-12-17 06:45+00'),
  (2, 'New year goals', 'Finish the course', FALSE, '2026-12-19 18:00+00', '2026-12-19 18:00+00'),
  (1, 'SQL basics', 'Tables, rows, columns', FALSE, '2026-12-21 09:30+00', '2026-12-21 09:30+00');

COMMIT;
