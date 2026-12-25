# TypeScript with React

**Prerequisites** — Complete day 26 and run the development server.

## Objective

Check component contracts before runtime. Think of a form with field types. TSX helps you do this. Allows JSX markup alongside TypeScript annotations.

## How it works

- **TSX** — Allows JSX markup alongside TypeScript annotations.
- **interface** — Describes an object shape such as props with string and number fields.
- **Type alias** — Names a type such as a union of allowed statuses.
- **ChangeEvent** — Types a change handler for a specific element such as HTMLInputElement.
- **Generic parameter** — Connects a reusable list item type with its render callback and can constrain useState values.

## Syntax and execution

```
function List<T extends string
```

1.  number>({items, label}: Props<T>)
2.  Define Props with an items array and a label callback using the same T. The working List in Typed.tsx writes that shape inline.
3.  Type inference connects the callback to the supplied items. Change a string array to numbers and inspect the type error on toLowerCase.
4.  For nullable state, spell out the union so a later selection is allowed. Run the type checker because Vite removes annotations while bundling.

## Code walkthrough

### 1. Typed props

Supply a checked string to a TSX child. The badge reads Learner. Find the returned JSX and identify which values determine its output.

### 2. Typed input

Update a string through a typed event. Typing cat shows 3 characters. Find the returned JSX and identify which values determine its output.

### 3. Generic list

Infer a row type from its items. The list contains lowercase a and b. Find the returned JSX and identify which values determine its output.

### 4. Typed selection

Store a nullable choice. Select cycles between Basic and Pro. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Types disappear at runtime. Validate external data before trusting it.

## Recap

Check component contracts before runtime. Explain why Type alias matters in this example and demonstrate the result without looking at the solution.
