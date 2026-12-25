# Writing JSX

**Prerequisites** — Complete day 3 and run the development server.

## Objective

Compose a profile using expressions. Think of a letter with calculated blanks. JSX transform helps you do this. Compiles markup into JavaScript calls that produce React elements.

## How it works

- **JSX transform** — Compiles markup into JavaScript calls that produce React elements.
- **Fragment** — Groups adjacent siblings without adding a DOM wrapper.
- **Curly braces** — Embed an expression such as a sum inside markup.
- **className** — Sets the CSS class attribute on an HTML element.
- **style** — Accepts an object with camelCase properties such as backgroundColor.

## Syntax and execution

```
<p style={{ fontSize: 20 }}>{price * 2}</p>
```

1. The outer braces switch into JavaScript. The inner pair creates an object with a numeric pixel value.
2. The multiplication produces a number React can render. A plain object cannot be displayed as text directly.
3. Wrap multiple sibling tags in <> and </>. Use a ternary for an inline decision because if is a statement.

## Code walkthrough

### 1. Expression

Evaluate a multiplication inside text. The subtotal is 100. Find the returned JSX and identify which values determine its output.

### 2. Siblings

Group two elements and apply a class. Invoice and Paid appear as siblings. Find the returned JSX and identify which values determine its output.

### 3. Dynamic styles

Change a style object with a color picker. The label adopts the selected color. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Tax line

Show a formatted total alongside a caption. The total is 141.60. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Mismatched nesting fails compilation. Close inner tags first and self-close inputs.

## Recap

Compose a profile using expressions. Explain why Curly braces matters in this example and demonstrate the result without looking at the solution.
