# Testing React

**Prerequisites** — Complete day 25 and run the development server.

## Objective

Verify observable user behavior. Think of a rehearsal with a written checklist. Unit test helps you do this. Checks an isolated function with known inputs.

## How it works

- **Unit test** — Checks an isolated function with known inputs.
- **Component test** — Renders a view with React Testing Library and checks accessible output.
- **Integration test** — Exercises connected features such as form submission and result rendering.
- **userEvent** — Simulates user interactions asynchronously including focus and typing.
- **Vitest** — Runs tests with expect assertions and vi mocks for controlled API responses.

## Syntax and execution

```
await user.click(screen.getByRole('button'))
```

1. Arrange the rendered component with a deterministic input. Query by role and accessible name when several buttons exist.
2. Act through userEvent and await the interaction. Assert on visible behavior rather than internal hook values.
3. Open examples.test.jsx and substitute a rejecting request with vi.fn().mockRejectedValue. Use findByText for delayed feedback.

## Code walkthrough

### 1. Unit contract

Compare a pure sum to the expected value. The sum contract prints Pass. Find the returned JSX and identify which values determine its output.

### 2. User event

Observe the accessible button label after clicking. The button reads Score 1 after one click. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Injected API

Substitute a controlled response for a real request. Load displays Mock result. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Form behavior

Enable submission only after typing. Whitespace leaves Clear disabled and real text enables it. Trace `useState`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Missing await can race the UI. Await interactions and use findByRole for delayed elements.

## Recap

Verify observable user behavior. Explain why Integration test matters in this example and demonstrate the result without looking at the solution.

Run `npm test -- src/course/26-testing` to isolate this lesson.
