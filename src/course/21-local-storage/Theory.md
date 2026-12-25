# Browser storage

**Prerequisites** — Complete day 20 and run the development server.

## Objective

Persist a preference across reloads. Think of a labeled drawer in one browser. localStorage helps you do this. Keeps origin-specific strings across browser sessions until cleared.

## How it works

- **localStorage** — Keeps origin-specific strings across browser sessions until cleared.
- **sessionStorage** — Scopes strings to a tab session and survives reloads.
- **JSON.stringify** — Encodes serializable values into text before writing.
- **JSON.parse** — Reconstructs values from valid JSON and throws for malformed text.
- **Quota** — Limits stored data and can cause a write to throw.

## Syntax and execution

```
localStorage.setItem(key, JSON.stringify(value))
```

1. Read inside a lazy state initializer so typing does not repeatedly parse the saved draft.
2. Catch parse errors and handle a missing key. After a change, synchronize the new value with storage in an effect.
3. Reload and compare with sessionStorage in another tab. Both APIs are synchronous so keep saved values small.

## Code walkthrough

### 1. Serialize

Round-trip a record through JSON. The restored level equals 3. Trace `JSON.stringify` → `JSON.parse`. Find the returned JSX and identify which values determine its output.

### 2. Tab draft

Write a tab-specific message. A successful write reports Saved. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Persistent notes

Restore saved text on mount. The note reappears on reload when storage is available. Trace `useLocalStorage`. Find the returned JSX and identify which values determine its output.

### 4. Clear draft

Persist or clear a draft. Clear restores an empty field even after remount. Trace `useLocalStorage`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Storage can be blocked or edited. Catch failures and keep secrets out.

## Recap

Persist a preference across reloads. Explain why JSON.stringify matters in this example and demonstrate the result without looking at the solution.
