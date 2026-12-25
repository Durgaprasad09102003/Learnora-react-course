# Interview practice

### 1. How does Custom hook work?

Shares stateful logic while each call owns independent state.

### 2. How does Rules of Hooks work?

Require ordinary hooks at the top level of components or hooks before early returns.

### 3. How does Debounce work?

Waits for a quiet interval by replacing the pending timeout.

### 4. How does Window subscription work?

Tracks resize events and removes the same listener during cleanup.

### 5. How does Hook naming work?

Uses a use prefix followed by a capital so tooling can check hook calls.

### 6. What would you check if the demo behaved unexpectedly?

Calling hooks conditionally changes their order. Move the condition inside the effect. Compare against this outcome. The viewport width changes on resize while the catalog count stays at six.
