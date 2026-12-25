# Interview practice

### 1. How does Create work?

Validates input and allocates a fresh identifier before insertion.

### 2. How does Read work?

Derives matching rows from the full collection using search and filters.

### 3. How does Update work?

Replaces the matching record while preserving its identifier.

### 4. How does Delete work?

Removes the selected ID and clears obsolete edit state.

### 5. How does Mock service work?

Simulates operations locally without production durability or shared database guarantees.

### 6. What would you check if the demo behaved unexpectedly?

Editing by filtered index changes the wrong student. Track IDs. Compare against this outcome. Adding Jo to B makes Jo visible under B and editing preserves the row ID.
