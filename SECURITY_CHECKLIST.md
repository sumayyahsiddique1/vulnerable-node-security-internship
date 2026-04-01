# Security Checklist — vulnerable-node

## Input Validation
[x] All user inputs sanitized with validator.escape()
[x] Email format validated before processing
[x] Search queries escaped before database use

## Authentication
[x] Passwords hashed with bcrypt (10 salt rounds)
[x] JWT tokens used for session management
[x] Login failures logged with Winston
[x] SQL injection blocked with parameterized queries

## HTTP Security
[x] Helmet.js applied — sets all security headers
[x] X-Content-Type-Options: nosniff
[x] X-Frame-Options: SAMEORIGIN
[x] Content Security Policy header set

## Data Transmission
[ ] HTTPS not yet configured (recommended for production)
[ ] Secure cookie flag requires HTTPS to enable

## Logging
[x] Winston logger set up
[x] Successful logins logged to security.log
[x] Failed login attempts logged with WARN level

## Best Practices
[x] Validate all inputs server-side
[x] Never store plaintext passwords
[x] Parameterize all database queries
[x] Use security-focused middleware (Helmet)
