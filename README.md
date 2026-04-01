# Vulnerable Node — Security Internship Project
## DevelopersHub Cybersecurity Internship

### Week 1 — Security Assessment
- Set up vulnerable-node app
- Ran OWASP ZAP automated scan (13 alerts found)
- Manually confirmed XSS and SQL Injection vulnerabilities

### Week 2 — Security Fixes Applied
- Added Helmet.js for HTTP security headers
- Added input sanitization with validator
- Fixed all SQL queries with parameterized queries
- Added bcrypt password hashing and JWT authentication

### Week 3 — Penetration Testing & Logging
- Ran Nmap port scans and service detection
- Verified all fixes hold against attacks
- Set up Winston logging for security events
- Final ZAP scan confirmed reduced alert count

### Tools Used
Kali Linux, OWASP ZAP, Nmap, Node.js, PostgreSQL, Firefox DevTools

### Libraries Installed
helmet, validator, bcrypt, jsonwebtoken, winston
