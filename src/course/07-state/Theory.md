# State and updates

**Prerequisites** — Complete day 6 and run the development server.

## Objective

Model a shopping basket. Think of a snapshot taken after each order. useState helps you do this. Returns the current snapshot and a setter starting from an initial value.

## How it works

- **useState** — Returns the current snapshot and a setter starting from an initial value.
- **Functional update** — Computes the next value from the latest queued value.
- **Batching** — Groups multiple updates into fewer renders so a handler still sees its original snapshot.
- **Immutable update** — Replaces objects with spread and arrays with map or filter to preserve old snapshots.
- **Lifting state** — Moves shared data to the closest common parent so siblings agree.

## Syntax and execution

```
const [count, setCount] = useState(0)
```

1. Destructuring gives the current number and a stable update function. The initializer applies at mount.
2. Two calls with count + 1 both compute from the same snapshot. Use x => x + 1 twice to queue two steps.
3. For nested data, copy each changed level. Lift the value to a parent when two controls must agree.

## Code walkthrough

### 1. Counter

Increment from the latest value. One click moves 0 to 1. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 2. Batch

Queue two increments for one click. One click moves 0 to 2 because each updater receives the previous result. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Basket

Replace an object and its nested array together. Two additions bring the total to $10. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Quantity

Share a count between two controls. The minus button disables at zero. Trace `useState`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Pushing into state reuses its reference. Return a new array.

## Recap

Model a shopping basket. Explain why Batching matters in this example and demonstrate the result without looking at the solution.
