# Interview practice

### 1. How does useState work?

Returns the current snapshot and a setter starting from an initial value.

### 2. How does Functional update work?

Computes the next value from the latest queued value.

### 3. How does Batching work?

Groups multiple updates into fewer renders so a handler still sees its original snapshot.

### 4. How does Immutable update work?

Replaces objects with spread and arrays with map or filter to preserve old snapshots.

### 5. How does Lifting state work?

Moves shared data to the closest common parent so siblings agree.

### 6. What would you check if the demo behaved unexpectedly?

Pushing into state reuses its reference. Return a new array. Compare against this outcome. Two additions bring the total to $10.
