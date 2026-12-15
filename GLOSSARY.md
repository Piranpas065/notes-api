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