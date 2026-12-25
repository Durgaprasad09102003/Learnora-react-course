# Error handling and debugging

**Prerequisites** — Complete day 23 and run the development server.

## Objective

Recover from a failed view. Think of a circuit breaker around one room. try/catch helps you do this. Handles synchronous throws or awaited failures inside its block.

## How it works

- **try/catch** — Handles synchronous throws or awaited failures inside its block.
- **Error boundary** — Shows fallback UI after a descendant throws during render.
- **Network panel** — Displays response status and timing for failed API requests.
- **React DevTools** — Inspects the component hierarchy with current props and state.
- **ESLint** — Flags static mistakes before the browser executes a module.

## Syntax and execution

```
static getDerivedStateFromError() { return {failed: true} }
```

1. Reproduce the failure and read the first application frame in the stack trace. Check the response body in Network for an API failure.
2. A parent boundary switches to fallback output after a child render throws. The failing subtree unmounts.
3. Retry clears the boundary state and mounts a fresh child. Handle rejected promises separately and show an actionable message.

## Code walkthrough

### 1. Parse failure

Catch malformed JSON at the point of use. Invalid JSON triggers native validation. Trace `useState` → `JSON.parse`. Find the returned JSX and identify which values determine its output.

### 2. API failure

Report a missing endpoint. The missing file yields a visible error status. Trace `useFetch`. Find the returned JSX and identify which values determine its output.

### 3. Render boundary

Trigger a child failure and retry with a fresh tree. Trigger failure replaces the child with Retry which restores the child. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Safe parser

Show actionable feedback below an input. An unmatched brace yields a hint and valid JSON reports Valid. Trace `useState` → `JSON.parse`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Boundaries miss event handler errors. Catch failures inside handlers.

## Recap

Recover from a failed view. Explain why Network panel matters in this example and demonstrate the result without looking at the solution.
