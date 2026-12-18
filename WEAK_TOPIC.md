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

- [ ] **Middleware-la `next()` marandhaa enna aagum?**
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
