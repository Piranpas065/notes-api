# Weak topics

Revision-la answer-a paakkaama modhalla kelvikku badhil sollunga. Correct ah sonna `[x]` podunga.

## Week 14 Day 1: REST design

- [ ] **`??` vs `||` enna difference?**
  - `??` → `null` / `undefined`-na mattum fallback
  - `||` → ellaa falsy values-kum fallback (`""`, `0`, `false` kooda)
  - `"" ?? "Old"` → `""`, `"" || "Old"` → `"Old"`
  - PATCH-ku `??` correct: "field anuppala" na `undefined` mattum dhaan

- [ ] **PATCH yen "usually" mattum idempotent?**
  - Value-a set pannaa idempotent: `{ "title": "New" }` 5 thadava anuppinaalum same result
  - Increment / append pannaa idempotent illa: `views + 1` 5 thadava = 5

## Week 14 Day 2: Zod validation

- [ ] **`formErrors` vs `fieldErrors` enna difference?**
  - Body-e illa (`undefined`) → `formErrors`
  - Body irukku, field thappu (`{}` / title "ab") → `fieldErrors`

- [x] **Middleware-la `next()` marandhaa enna aagum?**
  - Response-um anuppalana request hang aagum, controller-ku pogaadhu

## Week 14 Day 3: Error handling

- [ ] **Middleware order yen mukkiyam?**
  - `logger → cors → express.json() → routes → 404 → errorHandler`
  - Error vandhaa Express normal middleware-a skip pannittu, keezha irukkura error middleware-ku pogum
  - `logger` modhalla: illana broken JSON request log aagaadhu
  - `errorHandler` kadaisila: mela irukkura ellaathoda errors-um catch panna

- [ ] **Field errors client-ku epdi pogudhu?**
  - `ValidationError` class `details`-a store mattum pannum
  - `errorHandler` dhaan adha response-la anuppum

- [ ] **Error handler kadaisi block-la yen condition illa?**
  - `throw "oops"` maari `Error` illaadha values-um varalaam
  - Condition irundhaa response pogaadhu, request hang aagum

## Week 14 revision test (Dec 22): 82/100

- [x] **Offset vs cursor: endha pagination-la page 50-ku jump panna mudiyaadhu?**
  - **Cursor**-la mudiyaadhu (adutha / munnaadi mattum). Offset-la `?page=50` direct ah pogalaam
  - Test-la idhai reverse ah sonnen

- [ ] **`validateQuery` yen `res.locals`-la save pannudhu?**
  - Express 5-la `req.query` read-only getter. `req.query = ...` error kudukkum
  - Adhanala validated data-va `res.locals.query`-la vachu controller-la edukkurom

- [ ] **Idempotent methods full list**
  - GET, PUT, DELETE, **HEAD, OPTIONS**. PATCH usually, POST illa

- [ ] **Status codes-ku example sollanum, meaning mattum podhaadhu**
  - `401` token illa, `403` permission illa, `404` `GET /notes/999`, `409` duplicate email
  - API-la `404` = "resource not found", "page not found" illa

## Week 15 revision test (Dec 25): Week 15 7/8, Week 14 4/5, Week 11 2.5/5

- [ ] **0 count-um varanum na endha join, endha COUNT?**
  - `LEFT JOIN` + `COUNT(right table column)`. `INNER JOIN` potta match illaadha row varaadhu
  - `urgent` tag-ku `note_tags`-la match illa: `INNER` → varaadhu, `LEFT` → `0`

- [ ] **`NOT IN`-ku badhila `NOT EXISTS` yen safe?**
  - `NOT IN` list-la oru `NULL` irundhaalum 0 rows varum. `NOT EXISTS`-ku andha problem illa

- [ ] **SQL injection epdi thadukkaradhu? Input validation mattum podhuma?**
  - Parameterized query (`$1`): SQL thaniya, value thaniya
  - Validation extra safety mattum, adhu thaniya podhaadhu

- [ ] **Idempotent na "same response" ah?**
  - Illa, server-la final state same. `DELETE /notes/5`: 1st 204, 2nd 404, aana note 5 poidhu dhaan irukkum

## Week 11: Testing (Dec 25 test)

- [ ] **Arrange, Act, Assert na enna?**
  - Arrange = data ready pannu, Act = function run pannu, Assert = result check pannu

- [ ] **Mock na enna? API call-a yen mock panrom?**
  - Unmaiyaana API-ku badhila fake. Real API slow, internet venum, down aagalaam

- [ ] **Unit test vs integration test?**
  - Unit = oru function thaniya. Integration = pala parts sernthu velai seiyudha
  - Integration test "pala unit tests" illa

## Week 16: Prisma + transactions (Dec 28 test)

- [x] **Transaction na enna? Yen venum?**
  - Ellaam success (commit), illana edhuvum save aagaadhu (rollback)
  - `bulk-archive [1, 2, 9999]`: 9999 illa, adhanala 1, 2-um archive aagaadhu

- [ ] **Migration na enna? Push panna migration-a yen edit panna koodadhu?**
  - Database change-a record panra SQL file. Database-oda history
  - Already run aana migration thirumba run aagaadhu. Maathanum na puthu migration
  - Dec 28 revision: 1st paathi correct, "yen edit panna koodadhu" mattum vidupattuduchu

- [x] **N+1: 100 notes-ku loop-la evlo query? Fix enna?**
  - 100 + 1 = 101. Loop-a eduthuttu `include` use pannanum → 2 query

- [x] **Ovvoru request-kum `new PrismaClient()` potta enna problem?**
  - Ovvoru client-um thani connections open pannum. PostgreSQL limit (default 100) thaandi error varum
  - Oru client mattum create panni reuse pannanum

## Week 17: Authentication + authorization (Dec 29 test)

- [x] **Authentication vs authorization? `401` vs `403`? `httpOnly`? IDOR fix?**
  - Correct ah sonnen

- [ ] **Salt na enna?**
  - `bcrypt.hash()` password-oda serkura random value. Hash-kulla oru part-ah save aagum
  - `bcrypt.compare()` hash-a maathaadhu, adhe salt-a eduthu check mattum pannum
  - Rendu per ore password vechaalum vera hash varum

- [ ] **JWT-oda 3 parts?**
  - Header = algorithm + type (HTTP method illa). Payload = data. Signature = maathala nu proof
  - Secret token-la irukkaadhu, `.env`-la mattum. Secret = pena, signature = kaiyezhuthu

- [ ] **Access token yen short, refresh token yen long?**
  - Access token-a server store pannala, cancel panna mudiyaadhu. Adhanala 15 min
  - Refresh token database-la irukku, cancel panna mudiyum. Adhanala 7 days

- [ ] **`role: "ADMIN"` anuppuna edhu thadukkum?**
  - Register body-la vandhaa Zod schema (`role`-a edukkaadhu). Token-la maathinaa signature (`401`)

## Week 18 revision test (3.5 / 8)

- [ ] **CORS edha thadukkum, edha thadukkaadhu?**
  - Vera origin page, response-a padikkuradha **browser** thadukkum. Server illa
  - Postman, `curl`-a thadukkaadhu. Real protection auth dhaan

- [ ] **Rate limiting login-ku yen venum?**
  - Brute force (password-a thirumba thirumba guess panradhu) thadukka. Thaandinaa `429`

- [ ] **Test-ku thani database yen?**
  - Speed-ku illa. Tests ellaa users-ayum delete pannum, real data poida koodadhu
  - Ovvoru test-um clean database-la start aaganum

- [ ] **`app.ts`, `server.ts` yen pirikkanum?**
  - `app.ts` app-a create pannum, `server.ts` port open pannum
  - Tests port open pannaama app-a neradiyaa test pannalaam

- [ ] **Logs-la enna poda koodadhu?**
  - Password, token, cookie, secret keys, card maadhiri private data. Pino-la `redact`

- [ ] **User "error varudhu" nu sonnaa epdi kandupidikkanum?**
  - `requestId` kekkanum → log-la adha thedanum → file, line, stack trace paakkanum → fix → regression test

## Adutha revision-la pannanum (Dec 28-la meedhi vechadhu)

**1. Paakkaama ezhudhanum** (`service/notes.ts` paakkaama, puthu file-la):

- [ ] **`findNoteById`**: note + author-oda `id`, `name` mattum
  - Hint: `findUnique`, `where`, `include`, `select`
- [ ] **`deleteNote`**: note illana `false`, irundhaa delete panni `true`
  - Hint: mudhalla `findNoteById`, apram `await ... delete`
- [ ] **`findAllNotes`**: search, sort, pagination, total count
  - Hint: `where.OR`, `skip: (page - 1) * limit`, `take`, `count({ where })`
- [ ] **`bulkArchiveNotes`**: oru ID illanaalum edhuvum archive aaga koodadhu
  - Hint: `$transaction`, `tx` (`prisma` illa), `updateMany`, `count` compare

**2. Kelvigal:**

- [ ] **Week 15 SQL**: mela irukkura "Week 15 revision test" kelvigal
- [ ] **Frontend (Weeks 11-12)**: mela irukkura "Week 11: Testing" kelvigal + Week 12 notes
