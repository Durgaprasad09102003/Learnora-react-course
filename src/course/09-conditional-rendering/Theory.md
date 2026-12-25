# Conditional rendering

**Prerequisites** — Complete day 8 and run the development server.

## Objective

Choose a view for each request state. Think of a traffic signal. Early return helps you do this. Exits a component before the main view for a special case.

## How it works

- **Early return** — Exits a component before the main view for a special case.
- **Ternary** — Selects one of two expressions inline using a condition.
- **Logical AND** — Evaluates its right side only when the left side is truthy.
- **Loading view** — Signals a pending operation before data arrives.
- **Empty view** — Explains a successful response with zero results.

## Syntax and execution

```
if (loading) return <p>Loading</p>
```

1. Read hooks first so every render calls them in the same order. Return a pending view before accessing results.
2. Next check errors and then a successful empty list. Only the populated branch needs to map records.
3. Use a ternary when both branches have content. Use a boolean on the left of && for optional content.

## Code walkthrough

### 1. Choice

Choose a label from a flag. The true branch displays Active. Find the returned JSX and identify which values determine its output.

### 2. Disclosure

Show detail only while selected. Toggle reveals and hides Extra context. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Request states

Cycle through pending, empty and ready. Successive clicks cycle from Loading through No matches and Found one. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Gate

Switch between separate views using an early return. Open swaps to Close. Trace `useState`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Zero before && renders a digit. Compare length to zero or use if/else.

## Recap

Choose a view for each request state. Explain why Logical AND matters in this example and demonstrate the result without looking at the solution.
