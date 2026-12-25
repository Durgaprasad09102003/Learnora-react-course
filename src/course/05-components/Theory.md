# Components

**Prerequisites** — Complete day 4 and run the development server.

## Objective

Compose reusable cards. Think of a set of interchangeable building blocks. Function component helps you do this. Receives props and returns renderable content when React calls it.

## How it works

- **Function component** — Receives props and returns renderable content when React calls it.
- **Composition** — Combines smaller views by nesting them inside a parent.
- **Default export** — Allows one primary value imported without braces per module.
- **Named export** — Allows multiple reusable values imported by name with braces.
- **Legacy class** — Extends Component and implements render while new views typically use functions.

## Syntax and execution

```
export function Panel() { return <Star /> }
```

1. Move Star outside Panel so its identity survives the next parent render.
2. Render the same tag twice. React treats the two positions as separate instances even though the function is shared.
3. Import Panel by name in another file. A default export may be renamed at import time.

## Code walkthrough

### 1. Simple view

Render a reusable status label. The status says Online. Find the returned JSX and identify which values determine its output.

### 2. Composition

Reuse a named child twice. Two star symbols appear. Find the returned JSX and identify which values determine its output.

### 3. Nested panel

Toggle a composed detail view. Activity reveals 12 lessons viewed and hides it on the next click. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Metrics

Reuse a metric for two values. The same child renders 10 and 21 visits. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Lowercase tags denote host elements. Capitalize custom names and define them outside parents.

## Recap

Compose reusable cards. Explain why Default export matters in this example and demonstrate the result without looking at the solution.
