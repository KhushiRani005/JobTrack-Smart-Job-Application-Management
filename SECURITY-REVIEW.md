# Backend Authentication Security Review

Reviewed files:

- `backend/controllers/authController.js`
- `backend/middleware/authMiddleware.js`
- `backend/models/User.js`
- `backend/routes/authRoutes.js`

This is a read-only assessment of the authentication implementation. Findings are ordered by severity.

| # | Severity | File | Lines | Finding | Confidence |
|---|----------|------|-------|---------|------------|
| 1 | 🟡 MEDIUM | `backend/middleware/authMiddleware.js` | 18 | JWT verification does not explicitly pin the signing algorithm or validate issuer and audience claims. | 8/10 |
| 2 | 🟡 MEDIUM | `backend/middleware/authMiddleware.js` | 24 | The middleware trusts a token's user ID without checking whether the user still exists or is active. | 8/10 |
| 3 | ⚪ LOW | `backend/controllers/authController.js` | 35 | Registration responses reveal whether an email address is already registered. | 9/10 |
| 4 | ⚪ LOW | `backend/controllers/authController.js`; `backend/models/User.js` | 29; schema constraint | The minimum password length is six characters. | 9/10 |
| 5 | ⚪ LOW | `backend/controllers/authController.js` | 43 | bcrypt cost factor 10 is valid but may be lower than desired for a modern production deployment. | 9/10 |

## Details and suggested improvements

1. **JWT verification settings — Medium.** `jwt.verify` relies on the library's default accepted algorithms and does not check issuer or audience. Explicitly allow the algorithm used to sign tokens and validate matching issuer and audience claims when creating and verifying tokens. This makes the token contract clearer and less likely to be weakened accidentally.

2. **User account status — Medium.** The middleware accepts a valid token's user ID without confirming that the account still exists or is enabled. Look up the user during authentication and reject missing or disabled accounts. If access must be revoked immediately, consider short-lived access tokens and a revocation strategy.

3. **Account enumeration — Low.** Different registration responses for already-used and new email addresses let someone test whether an address has an account. If this information should not be public, use a generic response and an indistinguishable verification flow.

4. **Password length — Low.** Six characters is a weak minimum. Increase it (for example, to at least 12 characters) and consider blocking commonly compromised passwords. Keep controller validation and the model constraint consistent.

5. **bcrypt work factor — Low.** A cost factor of 10 hashes passwords rather than storing them in plaintext, but it may be worth increasing to at least 12 after measuring the effect on server response time. Keep the chosen factor configurable so it can be adjusted as hardware and requirements change.
