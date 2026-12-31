Word	    Artham	     Ninaivula vachukka
Node.js 	Browser illama JavaScript run panra runtime	Browser JS = button handle pannum, Node JS = server run pannum
Runtime	    Code-a run panra environment	Browser oru runtime, Node.js innoru runtime
Server	    Requests vaangi responses anuppura program	Hotel waiter 🍽️
Client	    Request anuppura side	Browser, mobile app, React app
HTTP	    Client-um server-um pesura rules (protocol)	Rendu perukkum common language
Request	    Client server-kitta kekkardhu	"Ellaa notes-um kudu"
Response	Server thiruppi anuppuradhu	Notes list JSON-la
HTTP method	Request enna action nu solradhu	GET edu, POST create, PUT update, DELETE delete
Status code	Result-a number-la solradhu	2xx ✅ success, 4xx ❌ client thappu, 5xx 💥 server thappu
Header	    Request/response-oda extra info	Content-Type: application/json (letter-oda envelope maadhiri)
JSON	    Data anuppura text format	{ "title": "First note" }
Port	    Server kekkura "door number"	localhost:3000 (oru building-la, room 3000)
localhost	Unga sondha computer	Internet illama test panna
npm	Packages install panra tool	npm install express
package.json Project details + packages + scripts	Project-oda ID card 🪪
Express	     Node.js-la server ezhudha easy aakkura framework	Plain Node 30 lines → Express 5 lines
Endpoint	 URL + method serndhadhu	GET /notes and POST /notes rendu vera vera endpoints
Route	URL + method-ku run aagura code: app.get("/notes", ...)
CRUD	Create (POST), Read (GET), Update (PUT), Delete (DELETE)
REST	URL = resource (noun), method = action (verb)
Router	Related routes-a thani file-la group panradhu
In-memory	RAM-la data, restart aanaa poyidum (nethu pesinom!)
Middleware	Route-ku munnaadi run aagura function (req, res, next)
next()	Adutha middleware/route-ku anuppu
CORS	Vera port/domain-la irundhu varra browser requests-a allow panra rules
Controller	req, res handle panradhu
Service	Actual data logic (req/res theriyaadhu)
Separation of concerns	Ovvoru file-kum oru velai
.env	Secrets/settings file, GitHub-ku poga koodaadhu

## Week 14 Day 1: REST design + versioning
REST API	URL resource-a sollum, method action-a sollum nu oru design style	DELETE /notes/5 ✅, /deleteNote?id=5 ❌
Resource naming	URL-la plural nouns, verbs illa	/notes ✅, /getNotes ❌
Nested resource	Oru resource-kulla innoru resource	/notes/5/comments (note 5-oda comments)
API versioning	Periya changes varumbodhu pazhaya apps break aagaama irukka version number	/api/v1/notes → apram /api/v2/notes (pazhaya mobile app v1-la safe)
PUT	Full object-a replace panradhu, ellaa fields-um venum	PUT { title } mattum anuppunaa → 400 "Content is required"
PATCH	Partial update, maathura fields mattum	PATCH { title } → tags, content apdiye irukkum (?? magic)
Idempotent	Same request evlo thadava anuppinaalum final result same	DELETE 5 thadava = 1 note delete. POST 5 thadava = 5 notes 😅
Safe method	Server data-va maathaadha method	GET (padikkum mattum, edhuvum maathaadhu)
Response envelope	Ellaa responses-kum oru same wrapper format	{ success: true, data: {...} } (letter-ku envelope maadhiri ✉️)

?? (nullish coalescing)	null/undefined-na mattum fallback	"" ?? "Old" → "", undefined ?? "Old" → "Old"
|| (OR)	Falsy (0, "", false, null, undefined)-na fallback	"" || "Old" → "Old" (PATCH-ku thappu!)
Mass assignment	User anuppura extra fields direct ah save aagura bug	{ "id": "hack" } → destructure panni block pannom 🔒

## Week 14 Day 2: Zod validation
Validation	Varra data correct format-la irukka nu check panradhu	title 3+ chars, tags array
Schema	Data epdi irukkanum nu rules	z.object({ title: z.string().min(3) })
Zod	TypeScript-friendly validation library	npm install zod
safeParse	Validate pannum, throw pannaama { success, data/error } tharum	parse() fail aanaa throw 💥, safeParse() result tharum
.partial()	Schema-la ellaa fields-ayum optional aakkum	patchNoteSchema = createNoteSchema.partial()
Never trust the client	Frontend validation-a Postman vachu bypass pannalaam, backend-la kandippa check	Thunder Client-la title: 123 anuppinom
Mass assignment	User anuppura extra fields direct ah save aagura security bug	isAdmin: true → Zod strip panniduchu 🔒
400 Bad Request	Client thappana data anuppunaa	title "ab" → 400
formErrors vs fieldErrors	Full object error vs field-wise errors	Body illa → formErrors, title short → fieldErrors.title

## Week 14 Day 3: Central error handling
Error handling	Error vandhaa app crash aagaama proper response anuppuradhu	404 + "Note not found"
Central error handler	Ellaa errors-um oru edathula handle aagum	errorHandler.ts
Error middleware	4 parameters (err, req, res, next) irukkura special middleware	3 params irundhaa Express adha error handler ah paakkaadhu
Custom error class	Own error type with status code	class NotFoundError extends AppError
Operational error	User/input-naala varra expected error	Note illa, title "ab"
Programmer error	Code bug	undefined.title → 500
asyncHandler	Async errors-a catch panni next(err)-ku anuppura wrapper	Express 4-ku venum, Express 5 automatic
Stack trace	Error enga vandhuchu nu kaattura code lines list	Terminal-la mattum, user-ku illa 🔒
Throw	Error-a create panni mela anuppuradhu	throw new NotFoundError("Note not found")

## Week 14 Day 4: Pagination, filtering, sorting, search
Pagination	Big data-va pages ah split panradhu	50 notes, 10 per page = 5 pages
Offset pagination	page + limit vachu skip panradhu	?page=3&limit=10 → 20 skip
Cursor pagination	Last item ID vachu adutha set edukkradhu	?after=abc123, infinite scroll-ku
Limit	Oru page-la evlo items	Default 10, max 100
Filtering	Condition match aagura items mattum	?tag=work → 16 notes
Sorting	Order-la arrange panradhu	?sort=-title → Z to A (- = descending)
Search	Text match	?search=react → title or content-la "react"
Query params	URL-la ? kku apram irukkura values, ellaam string	?page=2 → "2", z.coerce.number() number aakkum
Meta	Data-vai patthi extra info	{ page, limit, total, totalPages }
Seed data	Testing-ku sample data	seedNotes.ts, 50 notes

## Week 15 Day 1: Database + PostgreSQL basics
Database	Data-va permanent ah, organized ah save panra system	Server restart aanaalum notes poagaadhu (in-memory-la poyidum)
PostgreSQL	Tables-la data save panra popular database software	notes_db database PostgreSQL 17-la run aagudhu
SQL	Database kitta pesura language	CREATE TABLE notes (...) → notes table create aagum
Table / row / column	Table = oru vagai data, row = oru item, column = oru field	notes table, oru note = oru row, title = oru column
Primary key	Ovvoru row-kum unique ID, NULL aaga mudiyaadhu	users.id, notes.id (index automatic ah create aagum)
Data type	Column-la endha maadhiri data varalaam nu rule	title VARCHAR(255), content TEXT, is_archived BOOLEAN
Docker image	App run panna thevaiyaana ellaam irukkura ready-made template	postgres image (recipe maadhiri 📖)
Docker container	Image-la irundhu run aagura instance	notes-postgres container (recipe vachu senja saapadu 🍛)
Index	Data-va vega ah kandupidikka help panra extra structure	Book-oda last page index maadhiri. PRIMARY KEY, UNIQUE-ku automatic
UNIQUE constraint	Oru column-la same value rendu thadava vara koodaadhu	users.email UNIQUE → same email-la rendu user mudiyaadhu
Race condition	Rendu requests ore nerathula vandhu, timing-naala thappu result varradhu	Rendu perum "email free" nu paathu insert → UNIQUE onna block pannum 🔒
Offset vs cursor (database-la)	Offset N rows-a thaandi pogum, periya N-na slow. Cursor last item-la irundhu continue pannum	Cursor fast, aana direct ah page 5-ku jump panna mudiyaadhu

## Week 15 Day 2: CRUD queries + constraints
Query	Database-kitta kekkura SQL command	SELECT * FROM notes;
INSERT	Pudhu row add panradhu (POST maadhiri)	INSERT INTO users (name, email) VALUES ('Kumar', 'kumar@example.com')
SELECT	Rows-a padikkiradhu (GET maadhiri)	SELECT id, title FROM notes
UPDATE	Irukkura row-a maathuradhu (PATCH maadhiri)	updated_at thaanave maaraadhu, updated_at = NOW() naama podanum
DELETE	Row-a azhikkiradhu	DELETE FROM notes WHERE id = 25 → DELETE 1 (0 na match aana row illa)
WHERE	Endha rows nu filter	WHERE marandhaa UPDATE/DELETE ellaa rows-aiyum maathidum ⚠️
ORDER BY	Rows-a sort panradhu	ORDER BY created_at DESC → latest first. Idhu illana order guarantee illa
LIMIT / OFFSET	Evlo rows venum / evlo rows skip	Page 2, 10 per page → LIMIT 10 OFFSET 10
LIKE vs ILIKE	LIKE capital/small vera vera, ILIKE rendum onnu	'%react%': LIKE → 1 note, ILIKE → 5 notes
% (wildcard)	Inga edhu venaalum irukkalaam	'react%' = react-la start, '%react%' = enga irundhaalum
Single vs double quotes	'text' = value, "text" = column/table peru	title = "Weekly" → column "Weekly" does not exist 💥
Constraint	Thappana data-va database-ae block panra rule	Zod format check pannum, constraint kadaisi safety net 🔒
NOT NULL	Column-la NULL vara koodaadhu	name NULL → not-null constraint error
DEFAULT	Value kudukkalana thaanave varra value	is_archived → FALSE, created_at → NOW()
CHECK	Condition correct ah irundhaa mattum save	CHECK (price > 0) → minus price save aagaadhu

## Week 15 Day 3: Relationships + joins
Foreign key	Innoru table-oda row-a point panra column	notes.user_id → users.id. User 999 illana note insert aagaadhu 🔒
Orphan row	Parent illaadha child row	User 999 illa, aana avar peru-la "Ghost note"
ALTER TABLE	Munnadiye irukkura table-a maathuradhu	ALTER TABLE notes ADD CONSTRAINT ... FOREIGN KEY ...
One-to-many	Onnukku pala	Oru user, pala notes
Many-to-many	Rendu side-layum pala	Oru note-ku pala tags, oru tag-ku pala notes
Junction table	Many-to-many-a connect panra table	note_tags (note_id, tag_id)
Composite primary key	Rendu columns serndhu unique	PRIMARY KEY (note_id, tag_id) → adhe tag oru note-ku rendu thadava varaadhu
JOIN	Rendu tables-a match panni onnaa kaattradhu	notes + users → note title + author name
INNER JOIN	Rendu side-layum match aana rows mattum	users + notes → Suresh (0 notes) varamaattaar
LEFT JOIN	Left table (FROM) full ah, match illana NULL	users + notes → Suresh varuvaar, title = NULL
Alias	Table/column-ku short peru	FROM notes n, t.name AS tag
STRING_AGG	Pala rows-oda text-a onnaa serkkum (GROUP BY oda)	Note 1 → "react, javascript, study"
ON DELETE CASCADE	Parent delete aanaa child-um delete aagum	Note 1 delete → adhoda 5 comments-um delete
Transaction	Pala queries-a onnaa run panradhu: COMMIT = save, ROLLBACK = undo	BEGIN; DELETE ...; ROLLBACK; → data thirumba vandhuchu

## Week 15 Day 4: Grouping + reports
Aggregate function	Pala rows-a oru value ah maathum	COUNT, SUM, AVG, MIN, MAX
GROUP BY	Same value rows-a oru group ah serkkum	GROUP BY note_id → ovvoru note-kum oru row
COUNT(*) vs COUNT(column)	COUNT(*) rows-a ennum, COUNT(column) NULL illaadha values-a mattum ennum	LEFT JOIN-la Suresh: COUNT(*) → 1 ❌, COUNT(n.id) → 0 ✅
HAVING	Group panna apram filter	HAVING COUNT(comments.id) > 3
WHERE vs HAVING	WHERE rows-a GROUP BY-ku munnaadi filter pannum, HAVING groups-a apram filter pannum	WHERE is_archived = FALSE, HAVING COUNT(n.id) > 5
EXTRACT	Date-la irundhu year/month number edukkum	EXTRACT(MONTH FROM created_at) → 10
DATE_TRUNC	Date-a month/day start-ku maathum	DATE_TRUNC('month', '2026-10-15'::timestamp) → 2026-10-01
Top N query	Adhigama irukkura N rows	ORDER BY note_count DESC LIMIT 5 → top 5 tags
Normalization	Data duplicate aagaama tables split panradhu	Author peru users-la mattum, notes-la user_id mattum

## Week 15 Day 5: Subquery, CTE, index + SQL injection
Subquery	Oru query-kulla innoru query	WHERE id NOT IN (SELECT user_id FROM notes) → notes illaadha users
EXISTS / NOT EXISTS	Ulla irukkura query-ku oru row-aavadhu irukka / illaiya nu mattum paakkum	NOT EXISTS (SELECT 1 FROM notes n WHERE n.user_id = u.id) → Suresh
NOT IN + NULL problem	NOT IN list-la oru NULL irundhaalum 0 rows varum	NOT EXISTS-ku indha problem illa, adhu safe
CTE (WITH)	Query result-ku thaalkaalika peyar vachu table maadhiri use panradhu	WITH latest AS (...) SELECT ... FROM latest
CREATE INDEX	Adikkadi thedura column-ku naama podura index	CREATE INDEX idx_notes_user_id ON notes(user_id). Foreign key-ku automatic illa
Index cost	Search vegam, aana INSERT/UPDATE/DELETE konjam slow	Ella column-kum index poda koodaadhu
SQL injection	User type panra text SQL code ah odura aabathu	' OR '1'='1 → ella users-um veliya varum
Parameterized query	SQL thaniya, value thaniya anuppuradhu; value verum text ah thaan irukkum	WHERE email = $1, [email] → injection thadukkum
ER diagram	Tables-um avai inaiyura vidhamum kaattura padam	er-diagram.png: 5 tables, 5 relationships

## Week 15 Day 6: Revision (Week 11 testing words)
Unit test	Oru function-a thaniya check panradhu	expect(sum(2, 3)).toBe(5)
Integration test	Pala parts onnaa sernthu velai seiyudha nu check panradhu	GET /notes → route + controller + service → 200
Arrange, Act, Assert	Test ezhudhura 3 steps: ready pannu, run pannu, check pannu	const a = 2 → sum(a, 3) → toBe(5)
Mock	Unmaiyaana onnukku badhila test-la use panra fake	Fake API response (cinema stunt double maadhiri 🎬)

## Week 16 Day 1: pg + Prisma setup
Connection string	Database enga irukku, endha user, enna password nu solra address	DATABASE_URL → notes_prisma, NOTES_DB_URL → notes_db (.env-la)
Connection pool	Ready ah irukkura connections, ovvoru request-kum reuse aagum	src/lib/db.ts → new Pool({ connectionString })
ORM	SQL-ku badhila code moolama database use panra tool	Prisma. Normal CRUD-ku Prisma, complicated report-ku raw SQL
Prisma schema / model	Tables-a describe panra file / oru model = oru table	prisma/schema.prisma: User, Note, Tag, NoteTag, Comment
Composite primary key	Rendu column serndhu primary key	@@id([noteId, tagId]) → ore note-ku ore tag rendu thadava varaadhu
Migration	Database change-a record panra SQL file	npx prisma migrate dev --name init → 5 tables create aachu

## Week 16 Day 2: Prisma CRUD
Prisma Client	Code-la irundhu queries anuppura object	src/lib/prisma.ts → oru client mattum, ellaa edathulayum reuse
prisma generate	Schema-va padichu client code + types create pannum	schema.prisma maathura ovvoru thadavaiyum run pannanum
findUnique / findMany	Unique field vachu oru row / pala rows	findUnique({ where: { id } }) → illana null
skip / take	SQL OFFSET / LIMIT	skip: (page - 1) * limit, take: limit
contains + insensitive	SQL ILIKE maadhiri search	{ title: { contains: search, mode: "insensitive" } }
some	Related list-la onnaavadhu match aaganum	noteTags: { some: { tag: { name: tag } } }
Persistence	Server restart aanaalum data irukkardhu	Array-la azhinjidum ❌, database-la irukkum ✅

## Week 16 Day 3: Relations + N+1
include	Related data-vum serthu edukkum (SQL JOIN maadhiri)	include: { comments: true }
select	Thevaiyaana fields mattum edukkum	user: { select: { id: true, name: true } } → email veliya pogaadhu
connectOrCreate	Irundhaa connect, illana create	note-ku tag podumbodhu: react already irundhaa adhaiye use pannum
N+1 problem	1 list query + ovvoru item-kum 1 query	50 notes → loop-la 51 queries ❌, include-la 2 queries ✅

## Week 16 Day 4: Transactions, database errors, seed
Transaction	Pala queries: ellaam success, illana edhuvum save aagaadhu	bulk-archive [1, 2, 9999] → 1, 2-um archive aagaadhu
Commit / Rollback	Save / cancel panni pazhaya state-ku poradhu	ATM: panam varala na account-la kuraichadhu thirumba varum
ACID	Atomicity (all or nothing), Consistency (rules break aagaadhu), Isolation (transactions mix aagaadhu), Durability (save aanadhu pogaadhu)	Bank transfer
P2002 / P2025 / P2003	Prisma errors: duplicate / record illa / foreign key illa	409 / 404 / 400
409 Conflict	Already irukkura data oda clash	Adhe email-la rendaavadhu user
migrate dev / migrate deploy	Laptop-la create + run / production-la run mattum	Push panna migration-a edit panna koodadhu, puthusu create pannanum
Seed script	Sample data podura code	npx prisma db seed → 3 users, 15 notes
upsert	Irundhaa update, illana create	Seed rendu thadava run pannaalum duplicate aagaadhu

## Week 17 Day 1: Password hashing + register
Authentication	Neenga yaaru nu check panradhu	Login: email + password
Authorization	Ungalukku idhu seiya permission irukkaa nu check panradhu	Admin mattum ellaa users-ayum paakkalaam
Hashing	Thirumba original-ku maatha mudiyaadha text-a maathuradhu	practice123 → $2b$12$... Password-ku idhu dhaan
Encryption	Key irundhaa original-ku thirumba maathalaam	.env key thirudinaa ellaa password-um therinjidum ❌
Salt	Hash panna munnadi serkura random value	Rendu per practice123 pottaalum vera vera hash
bcrypt	Password-kaagave purposely slow ah irukkura hashing	bcrypt.hash(password, 12) → 12 perusaana innum slow

## Week 17 Day 2: Login + JWT
JWT	Server sign panna token: header.payload.signature	Login aana apram kidaikkum, cinema ticket maadhiri
Payload	Token ulla irukkura data. Encrypted illa, yaarum padikkalaam	{ id: 4, iat, exp } → password poda koodadhu ❌
Signature	Token-a yaarum maathala nu prove pannum	Oru letter maathinaalum 401
Bearer token	Header-la anuppura token	Authorization: Bearer <token>
Secret	Token sign panra key, .env-la mattum	JWT_SECRET. Veliya ponaa endha user maadhiriyum token create pannalaam
401 / 403	Yaaru nu theriyala / theriyum, aana permission illa	Token illa → 401, normal user admin page → 403

## Week 17 Day 3: Cookies, refresh token, logout
Access token	API-ku use panra short-life token (15 min)	Cinema ticket. Server save pannaadhu, adhanala cancel panna mudiyaadhu
Refresh token	Puthu access token vaanga mattum use panra long-life token (7 days)	Membership card. Database-la SHA-256 hash
httpOnly cookie	JavaScript-aala padikka mudiyaadha cookie	localStorage ❌, httpOnly cookie ✅
secure	HTTPS-la mattum cookie pogum	Production-la true, local-la false
sameSite	Vera site-la irundhu vara request-ku cookie poradha control pannum	sameSite: "lax"
XSS	Unga page-la hacker-oda script odradhu	localStorage-la irukkura token-a thirudum
CSRF	Vera site, user-oda cookie-a use panni request anuppuradhu	sameSite cookie idha kuraikkum
Rotation	Refresh token use aana odane pazhasa cancel panni puthusu tharadhu	Pazhaya token thirumba anuppinaa 401

## Week 17 Day 4: Ownership + roles
Ownership check	Indha note indha user-odadhaa nu paakkuradhu	findFirst({ where: { id, userId } })
IDOR	URL-la ID maathi mathavanga data-va paakka mudiyura bug	Ravi GET /notes/1 (Anu note) → 404 varanum
RBAC	Role vachu permission kudukkuradhu	requireRole("ADMIN") → normal user-ku 403
Least privilege	Thevaiyaana permission mattum kudukkuradhu	Puthu user default role USER, ADMIN illa
Enum	Kudutha values-la onnu mattum varalaam	enum Role { USER ADMIN }
404 vs 403 (ownership)	Mathavanga note-ku 404, note irukku nu kooda theriya koodadhu	403 anuppinaa note irukku nu therinjidum

## Week 18 Day 1: Helmet, CORS, rate limiting
Security headers	Browser-ku "idha allow pannu, idha pannadha" nu solra response headers	X-Content-Type-Options: nosniff
Helmet	Security headers-a set panra Express package	app.use(helmet())
Origin	Protocol + domain + port. Onnu maarinaalum vera origin	http://localhost:3000 vs http://localhost:5173 → vera origin
CORS	Vera origin page, unga API response-a padikkalaamaa nu browser check panradhu	Browser rule mattum. Postman, curl follow pannaadhu
Rate limiting	Oru neram-la evlo requests nu limit	Login: 15 min-ku 10 tries, thaandinaa 429
Brute force	Password-a thirumba thirumba guess panradhu	1000 passwords try panradhu → rate limiting idha slow pannum
Fail fast	Problem irundhaa start aagum bodhe niruthuradhu	JWT_SECRET illana server start aagaadhu


## Week 18 Day 2: OWASP Top 10
OWASP Top 10	Web apps-la adhigamaa vara security problems list	Broken access control, Injection
Broken access control	Permission illaadhavanga data-va access panradhu	User A, User B note-a paakkuradhu (IDOR)
Injection	User input code / SQL ah run aagaradhu	Search-la ' OR 1=1 -- → normal text ah dhaan search aaganum
Mass assignment	Client anuppura ellaa fields-ayum appadiye save panradhu	Register-la role: "ADMIN" anuppi admin aagaradhu
Dependency vulnerability	Neenga use panra package-la irukkura security problem	npm audit kaattum

## Week 18 Day 3: API testing
Unit test	Oru function-a mattum test	hashRefreshToken("abc") correct hash tharudhaa
Integration test	Route + middleware + database serthu test	POST /auth/login → 401
Supertest	Express app-ku test-la irundhu request anuppura tool	request(app).post("/api/v1/auth/login")
Test database	Tests-ku mattum thani database	notes_test. Illana tests real data-va delete pannidum
Test isolation	Oru test innoru test-a affect pannaadhadhu	beforeEach-la users ellaam delete

## Week 18 Day 4: Ownership, error, transaction tests
Happy path	Ellaam correct ah pona flow	Rendu note-um archive aagi 200
Edge case	Apoorvamaa vara / limit-la irukkura case	Kadaisi page, page=0
Regression test	Fix panna bug thirumba varaama paathukkura test	200kb body-ku 500 illa, 413
Test helper	Tests-la repeat aagura code-ku function	createUser(), loginAs(user), createNote(user)
Coverage	Evlo code tests-la run aachu nu %	100% irundhaalum bugs irukkalaam

## Week 18 Day 5: Logging
Structured logging	Logs-a JSON ah ezhudhuradhu, search panna easy	{"level":50,"req":{"id":"..."},"msg":"Unhandled error"}
Pino	Fast ah irukkura Node logger	logger.info("Server is running")
Log level	Mukkiyathuvam: debug, info, warn, error	2xx → info, 4xx → warn, 5xx → error
Request ID	Ovvoru request-kum unique ID, adhoda logs-a kandupidikka	X-Request-Id header, error.requestId
Redaction	Logs-la secrets-a maraikkiradhu	"authorization":"[Redacted]"
Health check	Server nallaa irukkaa nu solra route	GET /health → SELECT 1, database off na 503

## Week 19 Day 1: Indexes
Sequential scan	Table-la ellaa rows-ayum onnonna padikkiradhu	Index illaama user 13-oda notes theda 1,00,015 rows padichudhu
Index scan	Index vachu thevaiyaana rows-ku nera pogaradhu	20 notes-ku 20 rows mattum padichudhu
EXPLAIN ANALYZE	Query-a run panni, epdi thedichu, evlo neram aachu nu kaattum	Before 0.92 ms → after 0.03 ms
Composite index	Rendu / adhukku mela columns serndha index	@@index([userId, createdAt])
Leftmost prefix rule	Composite index-la mudhal column query-la irundhaa dhaan nallaa help pannum	(user_id, created_at) index, created_at mattum vachu theda nallaa help pannaadhu

## Week 19 Day 2: Redis caching + queue
Redis	Data-va memory-la vaikkura fast store	Stats-a Redis-la irundhu edukka sumaar 1 ms
Cache hit / miss	Cache-la irukku / illa	Mudhal stats call miss, rendaavadhu hit
Cache-aside	Mudhalla cache paaru; illana database-la eduthu cache-la podu	getNoteStats()
Cache key	Cache-la data-oda peru. userId kattaayam venum	notes:stats:13. userId illana oru user data innoruthharukku poidum
TTL	Evlo neram kazhichu cache thaana delete aaganum	60 seconds. Invalidation miss aana TTL kaapaathum
Invalidation	Data maarinaa pazhaya cache-a udane delete panradhu	Note create aanadhum clearNoteStats(userId)
Stale data	Pazhasaana, ippo correct illaadha data	Database-la 6 notes, cache-la innum 5
Queue	Jobs line-la nikkura idam	Hotel-la order cheettu line
Worker	Queue-la irukkura jobs-a pinnaadi seiyyura thani process	Hotel-la samaiyalkaarar

Slow velai yen queue-ku pogudhu?
1. Email, thumbnail queue-ku pogum, yen-na adhu mudiyira varaikkum user wait panna thevai illa.
2. Worker na queue-la irundhu job eduthu pinnaadi seiyyura thani process.
3. Login queue-ku poga koodadhu, yen-na password correct ah nu user-ku udane badhil venum.

## Week 19 Day 3: Docker
Image	App + adhukku thevaiyaanadhellaam serndha package, maaraadhu	notes-api:latest, redis:7. Frozen meal maadhiri
Container	Run aagura image. Oru image-la irundhu niraya containers seiyyalaam	notes-redis
Dockerfile	Image epdi build pannanum nu steps	FROM, WORKDIR, COPY, RUN, CMD
Layer cache	Maaraadha steps-a thirumba build pannaama reuse panradhu	package*.json mudhalla copy → code maarinaalum npm ci thirumba run aagaadhu
Multi-stage build	Build-ku oru stage, run-ku chinna stage	COPY --from=build /app/dist ./dist. src, tests kadaisi image-la illa
Docker Compose	Pala containers-a ore command-la start panradhu	docker compose up --build → api, db, redis
Service name	Compose-la containers oruthara oruthar koopidura peru	Database host db, localhost illa. Container-la localhost na andha container dhaan
Volume	Container delete aanaalum data irukkura idam	db-data. docker compose down -v pottaa idhuvum delete aagum
Healthcheck	Service ready aachaa nu adikkadi check panradhu	pg_isready. db healthy aana apram dhaan api start aagum
.dockerignore	Image-kulla poga koodaadha files list	node_modules, .env*, .git, dist
