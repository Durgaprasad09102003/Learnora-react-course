# Interview practice

### 1. How does Unit test work?

Checks an isolated function with known inputs.

### 2. How does Component test work?

Renders a view with React Testing Library and checks accessible output.

### 3. How does Integration test work?

Exercises connected features such as form submission and result rendering.

### 4. How does userEvent work?

Simulates user interactions asynchronously including focus and typing.

### 5. How does Vitest work?

Runs tests with expect assertions and vi mocks for controlled API responses.

### 6. What would you check if the demo behaved unexpectedly?

Missing await can race the UI. Await interactions and use findByRole for delayed elements. Compare against this outcome. Load displays Mock result.
