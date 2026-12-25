# Custom hooks

**Prerequisites** — Complete day 16 and run the development server.

## Objective

Extract reusable behavior. Think of a recipe used in independent kitchens. Custom hook helps you do this. Shares stateful logic while each call owns independent state.

## How it works

- **Custom hook** — Shares stateful logic while each call owns independent state.
- **Rules of Hooks** — Require ordinary hooks at the top level of components or hooks before early returns.
- **Debounce** — Waits for a quiet interval by replacing the pending timeout.
- **Window subscription** — Tracks resize events and removes the same listener during cleanup.
- **Hook naming** — Uses a use prefix followed by a capital so tooling can check hook calls.

## Syntax and execution

```
const delayed = useDebounce(query, 400)
```

1. Name the hook after the behavior it exposes. Return the delayed value and hide timeout management inside.
2. Every query change cancels the previous timer before scheduling the next. Rapid input therefore publishes only the final value.
3. Open src/hooks/index.js and compare useWindowSize. Both hooks release an external resource when their caller leaves.

## Code walkthrough

### 1. Independent hooks

Toggle a separate counter label. Two additions then Reveal show 2. Trace `useCounter` → `useToggle`. Find the returned JSX and identify which values determine its output.

### 2. Saved search

Debounce a persistent text field. The query survives a reload and the result trails edits. Trace `useLocalStorage` → `useDebounce`. Find the returned JSX and identify which values determine its output.

### 3. Adaptive data

Combine viewport and fetch hooks. The viewport width changes on resize while the catalog count stays at six. Trace `useWindowSize` → `useFetch`. Find the returned JSX and identify which values determine its output.

### 4. Double counter

Prove hook calls are independent. Clicking the first button leaves the second count unchanged. Trace `useCounter`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Calling hooks conditionally changes their order. Move the condition inside the effect.

## Recap

Extract reusable behavior. Explain why Debounce matters in this example and demonstrate the result without looking at the solution.
