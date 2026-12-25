# Interview practice

### 1. How does Reducer work?

Purely computes the next state from the current state and an action.

### 2. How does Action work?

Describes an event with a type and optional payload.

### 3. How does dispatch work?

Queues an action for React to process with the reducer.

### 4. How does Initial state work?

Defines the starting shape before the first event.

### 5. How does Immutable transition work?

Returns a fresh changed object while preserving unrelated fields.

### 6. What would you check if the demo behaved unexpectedly?

Missing returns produce undefined. Handle unknown actions explicitly. Compare against this outcome. Withdrawal at zero leaves the balance unchanged.
