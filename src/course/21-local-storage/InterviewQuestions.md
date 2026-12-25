# Interview practice

### 1. How does localStorage work?

Keeps origin-specific strings across browser sessions until cleared.

### 2. How does sessionStorage work?

Scopes strings to a tab session and survives reloads.

### 3. How does JSON.stringify work?

Encodes serializable values into text before writing.

### 4. How does JSON.parse work?

Reconstructs values from valid JSON and throws for malformed text.

### 5. How does Quota work?

Limits stored data and can cause a write to throw.

### 6. What would you check if the demo behaved unexpectedly?

Storage can be blocked or edited. Catch failures and keep secrets out. Compare against this outcome. The note reappears on reload when storage is available.
