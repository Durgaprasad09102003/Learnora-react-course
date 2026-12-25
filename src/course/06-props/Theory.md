# Props and data flow

**Prerequisites** — Complete day 5 and run the development server.

## Objective

Pass values down and events up. Think of a menu and a call bell. Props helps you do this. Carry read-only inputs from parent to child in one direction.

## How it works

- **Props** — Carry read-only inputs from parent to child in one direction.
- **Default parameter** — Supplies a fallback for missing or undefined destructured inputs.
- **children** — Receives content nested between component tags.
- **Callback prop** — Lets a child request a change by calling a function supplied by its parent.
- **Prop drilling** — Forwards values through intermediate components that have no use for them.

## Syntax and execution

```
function Price({amount, currency = 'INR'})
```

1. JSX attributes become fields on the props object. Braces around an amount pass a number instead of a string.
2. Destructure fields in the parameter list and use children for flexible nested markup.
3. When a choice changes, invoke the supplied callback. The owner can then send a different value down on the next render.

## Code walkthrough

### 1. Default name

Compare omitted and explicit props. Guest and Asha appear in separate greetings. Find the returned JSX and identify which values determine its output.

### 2. Slot

Wrap nested content in a fieldset. A fieldset surrounds Selected plan. Find the returned JSX and identify which values determine its output.

### 3. Callback

Ask a parent to select a plan. Upgrade changes Free to Plus. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Price

Format an amount with a default currency. The missing currency becomes INR. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Mutating inputs hides ownership. Let the parent update its data.

## Recap

Pass values down and events up. Explain why children matters in this example and demonstrate the result without looking at the solution.
