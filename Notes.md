<!-- Before Attack -->
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 15
ETag: W/"f-VaSQ4oDUiZblZNAEkkN+sX+q3Sg"
Date: Tue, 29 Dec 2026 14:42:00 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"status":"ok"}

<!--After helmet-->
HTTP/1.1 200 OK
Content-Security-Policy: default-src 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src 'self';script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
Origin-Agent-Cluster: ?1
Referrer-Policy: no-referrer
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-DNS-Prefetch-Control: off
X-Download-Options: noopen
X-Frame-Options: SAMEORIGIN
X-Permitted-Cross-Domain-Policies: none
X-XSS-Protection: 0
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 15
ETag: W/"f-VaSQ4oDUiZblZNAEkkN+sX+q3Sg"
Date: Tue, 29 Dec 2026 14:49:59 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"status":"ok"}

<!-- Week 18 Day 1: Inniku kelvi -->
Q: Postman-la work aagudhu, browser-la CORS error varudhu. Yen?
A: Postman oru tool, browser illa. CORS browser mattum check panra rule. Server Access-Control-Allow-Origin
   header-la page-oda origin-a allow pannalana, browser response-a JavaScript-ku kudukkaadhu.
   Postman-kum andha header varum, aana adhu check pannaadhu. Adhanaala CORS auth-ku badhil illa.

<!-- Week 18 Day 2: Inniku kelvi -->
Q: Mass assignment na enna? Unga API-la enga vandhirukkalaam?
A: Request body-la user kudukkura ellaa fields-ayum appadiye database-la save / update panradhu.
   Register-la (role: "ADMIN") and note update-la (userId: 5) vandhirukkalaam.
   Fix: data: req.body podaama, allow panna fields mattum edukkanum.

<!-- Week 18 Day 3: Inniku kelvi -->
Q: Test-la Prisma-va mock panradhu vs real database, edhu yen?
A: Integration test-ku real test database (notes_test). Unique, foreign key, transaction rollback ellaam
   database dhaan pannudhu, mock-la adhu test aagaadhu.
   Mock fast, database venaam. Database thevai illaadha logic-oda unit test-ku use pannalaam.
   Example: bulk-archive rollback test-ku real database venum.

<!-- Week 18 Day 4: Inniku kelvi -->
Q: 100% coverage irundhaa bugs illa nu artham ah?
A: Illa. Coverage tells you which code was executed, not whether the code behaved correctly.
   Example: test-la expect() line-a delete pannaalum coverage maaraadhu, aana test bug-a kandupidikkaadhu.
   Adhanaala code-a break panni, test fail aagudhaa nu paakkanum.
