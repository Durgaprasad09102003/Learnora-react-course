# Interview practice

### 1. How does Authentication work?

Establishes identity through a trusted service in production.

### 2. How does Authorization work?

Checks permission on the server for each protected resource.

### 3. How does JWT work?

Carries claims whose signature, expiry, issuer and audience need verification and whose payload can be readable.

### 4. How does Session cookie work?

Can carry a session identifier with HttpOnly, Secure and appropriate SameSite settings alongside CSRF protection.

### 5. How does Protected route work?

Directs visitors to login for convenience while the API enforces access.

### 6. What would you check if the demo behaved unexpectedly?

Client context can be modified. Never rely on mock login for security and invalidate real sessions on logout. Compare against this outcome. Entering an alias shows a greeting and logout restores the guard.
