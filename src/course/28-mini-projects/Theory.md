# Mini projects

**Prerequisites** — Complete day 27 and run the development server.

## Objective

Combine hooks in independent apps. Think of a workshop with ten small stations. Derived total helps you do this. Computes expenses from entries to prevent stale duplicate state.

## How it works

- **Derived total** — Computes expenses from entries to prevent stale duplicate state.
- **Interval cleanup** — Stops a digital clock when its view closes.
- **Controlled query** — Drives visible products from the current search input.
- **Stable identifier** — Keeps notes and tasks associated with the correct edit controls.
- **Mock fallback** — Provides clearly labeled weather data when a request fails.

## Syntax and execution

```
const total = entries.reduce((n, item) => n + item.cents, 0)
```

1. Choose one source of truth per project. The expense tracker stores integer cents and computes totals from rows.
2. Compare notes with tasks. Both edit by ID but only tasks need a completion flag. Inspect their separate storage keys.
3. Open Projects to try all ten apps. Test zero division, network loss and timer cleanup as separate edge cases.

## Code walkthrough

### 1. Counter app

Change the total in either direction. Two additions and one subtraction leave 1. Find the returned JSX and identify which values determine its output.

### 2. Task list

Add and complete a task. Completed tasks display a strike-through. Find the returned JSX and identify which values determine its output.

### 3. Expense tracker

Record purchases and calculate the sum. Adding 2.50 and 1.25 gives $3.75. Find the returned JSX and identify which values determine its output.

### 4. Product finder

Filter the catalog as you type. Typing tote leaves Market tote. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

String addition concatenates amounts. Convert and validate numbers before summing.

## Recap

Combine hooks in independent apps. Explain why Controlled query matters in this example and demonstrate the result without looking at the solution.
