# Performance and modern React

**Prerequisites** — Complete day 22 and run the development server.

## Objective

Measure and prioritize expensive renders. Think of a priority lane for urgent input. React.memo helps you do this. Can skip child renders with unchanged props while useCallback caches a function identity.

## How it works

- **React.memo** — Can skip child renders with unchanged props while useCallback caches a function identity.
- **useMemo** — Caches a calculation until dependencies change and should follow measurement with React DevTools Profiler.
- **lazy** — Defers module loading for code splitting while Suspense displays a pending fallback.
- **useTransition** — Marks updates as interruptible while useDeferredValue lets expensive output lag behind input.
- **useActionState** — Tracks action results and pending state while useOptimistic previews changes and use reads a resource such as a cached promise or context.

## Syntax and execution

```
const delayed = useDeferredValue(query)
```

1. Profile typing before optimizing. Keep the controlled input urgent while the expensive subtree receives a deferred value.
2. Memoize the filtering calculation using the deferred query. A memoized child can skip unchanged props if callback identity also stays stable.
3. For the voting form, useActionState receives the previous result and useOptimistic provides temporary feedback. A cached promise read with use can suspend until ready. Avoid creating a fresh promise in render.

## Code walkthrough

### 1. Cached list

Defer filtering until urgent typing is painted. An empty query matches 5000 items. Trace `useState` → `useDeferredValue` → `useMemo` → `filter`. Find the returned JSX and identify which values determine its output.

### 2. Stable callback

Keep a memoized child callback stable. Each click increments the parent counter. Trace `memo` → `useState` → `useCallback`. Find the returned JSX and identify which values determine its output.

### 3. Optimistic action

Preview a vote while a form action settles. A vote appears immediately while Saving is visible then remains committed. Trace `useActionState` → `setTimeout` → `useOptimistic`. Find the returned JSX and identify which values determine its output.

### 4. Split view

Load another component on a transition. Open loads the filtering panel on demand. Trace `lazy` → `useState` → `useTransition`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Memoizing cheap work adds overhead. Profile before and after.

## Recap

Measure and prioritize expensive renders. Explain why lazy matters in this example and demonstrate the result without looking at the solution.

## Reading a resource

Inside a component, call `const theme = use(ThemeContext)` to read a context in React 19. For a promise, pass a stable promise from a cache and place the reader under Suspense with an error boundary for rejection.
