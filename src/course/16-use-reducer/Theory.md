# Reducers

**Prerequisites** — Complete day 15 and run the development server.

## Objective

Coordinate complex state transitions. Think of a ledger processing transaction slips. Reducer helps you do this. Purely computes the next state from the current state and an action.

## How it works

- **Reducer** — Purely computes the next state from the current state and an action.
- **Action** — Describes an event with a type and optional payload.
- **dispatch** — Queues an action for React to process with the reducer.
- **Initial state** — Defines the starting shape before the first event.
- **Immutable transition** — Returns a fresh changed object while preserving unrelated fields.

## Syntax and execution

```
const [state, dispatch] = useReducer(reduce, initial)
```

1. Choose events that describe intent. A deposit carries an amount while reset can use the initial state directly.
2. Dispatch queues work. The reducer receives the previous state and action and decides whether to accept the transition.
3. Return the same object for a rejected withdrawal. Keep random IDs and API requests outside the pure reducer.

## Code walkthrough

### 1. Reducer count

Dispatch a numeric increment. One click adds two. Trace `useReducer`. Find the returned JSX and identify which values determine its output.

### 2. Actions

Branch on the event type. Reset returns any hit count to zero. Trace `reduce` → `useReducer` → `dispatch`. Find the returned JSX and identify which values determine its output.

### 3. Ledger

Reject withdrawals beyond available funds. Withdrawal at zero leaves the balance unchanged. Trace `reduce` → `useReducer`. Find the returned JSX and identify which values determine its output.

### 4. Queue

Dispatch a new label into an immutable queue. Each click appends the next numbered guest. Trace `useReducer`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Missing returns produce undefined. Handle unknown actions explicitly.

## Recap

Coordinate complex state transitions. Explain why dispatch matters in this example and demonstrate the result without looking at the solution.
