# Demo authentication

**Prerequisites** — Complete day 24 and run the development server.

## Objective

Separate a mock session from access checks. Think of a badge and a room permission list. Authentication helps you do this. Establishes identity through a trusted service in production.

## How it works

- **Authentication** — Establishes identity through a trusted service in production.
- **Authorization** — Checks permission on the server for each protected resource.
- **JWT** — Carries claims whose signature, expiry, issuer and audience need verification and whose payload can be readable.
- **Session cookie** — Can carry a session identifier with HttpOnly, Secure and appropriate SameSite settings alongside CSRF protection.
- **Protected route** — Directs visitors to login for convenience while the API enforces access.

## Syntax and execution

```
return name ? <Outlet /> : <Login />
```

1. In the demonstration a form stores a display name in context. The guard reads it before choosing an outlet.
2. Logout clears the value so the protected view unmounts. Refreshing this lesson loses the demo session.
3. Production systems verify identity and permissions on a server. Avoid storing credentials in the browser examples or entering a real password.

## Code walkthrough

### 1. Identity

Toggle an in-memory demo session. Signing in swaps the action to Sign out. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 2. Permissions

Display an editor action only for a simulated role. The simulated editor sees Editor tools. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Profile guard

Protect a nested demo view using session context. Entering an alias shows a greeting and logout restores the guard. Trace `createContext` → `useContext` → `useState`. Find the returned JSX and identify which values determine its output.

### 4. Demo logout

Clear a sample display identity. Logout removes the display name. Trace `useState`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Client context can be modified. Never rely on mock login for security and invalidate real sessions on logout.

## Recap

Separate a mock session from access checks. Explain why JWT matters in this example and demonstrate the result without looking at the solution.
