# JavaScript essentials

**Prerequisites** — Complete day 2 and run the development server.

## Objective

Transform records without mutation. Think of a spreadsheet with calculated columns. const helps you do this. Prevents reassignment while let permits it and neither freezes an object.

## How it works

- **const** — Prevents reassignment while let permits it and neither freezes an object.
- **Destructuring** — Extracts named fields or array positions while rest collects remaining values.
- **Spread** — Copies enumerable fields or expands items into a new array with shared nested references.
- **Array methods** — map transforms each item, filter keeps matches, find returns the first match and reduce accumulates one result.
- **await** — Pauses an async function until a promise settles and throws on rejection.

## Syntax and execution

```
const labels = users.map(({name}) => name)
```

1. The arrow receives one user at a time. Parentheses wrap the destructured parameter and the short body returns its expression.
2. Use filter before map to reduce work. For an empty array supply an initial accumulator such as 0 to reduce.
3. An async function always returns a promise. Await it inside try/catch. If find returns undefined, optional chaining stops at that value.

## Code walkthrough

### 1. Object copy

Spread a record and override one field. Devi advances to level 2 without editing user. Find the returned JSX and identify which values determine its output.

### 2. Score pipeline

Filter passing scores then sum them. Only 70 and 90 survive so the sum is 160. Trace `filter` → `reduce`. Find the returned JSX and identify which values determine its output.

### 3. Async lookup

Resolve a promise then display the first match. Find member reveals Sam after the promise resolves. Trace `useState` → `find`. Find the returned JSX and identify which values determine its output.

### 4. Double points

Map scores into doubled values. The sequence is 4, 6, 10. Trace `map`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Reading a missing nested field throws. Use optional chaining like user?.name.

## Recap

Transform records without mutation. Explain why Spread matters in this example and demonstrate the result without looking at the solution.

## Strings and modules

Backticks create a template literal. In `Hello ${name}` the expression between braces supplies the current value. Put export before a function to make it available by name. Import it with braces in another module.
