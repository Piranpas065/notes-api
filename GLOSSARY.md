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