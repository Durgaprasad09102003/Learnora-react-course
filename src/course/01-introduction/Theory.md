# Introduction to React

**Prerequisites** — Basic HTML and JavaScript. Open the Commands page for setup.

## Objective

Model a ticket desk as components. Think of a blueprint for a changing storefront. React library helps you do this. Describes interactive views while a framework also chooses routing and data conventions.

## How it works

- **React library** — Describes interactive views while a framework also chooses routing and data conventions.
- **SPA** — Updates one document during navigation while an MPA loads separate documents.
- **Declarative rendering** — Describes the desired screen from data instead of issuing DOM edits.
- **Virtual DOM** — Represents the intended tree in memory while the DOM holds actual browser nodes.
- **Reconciliation** — Compares trees by position, type and key so React can commit necessary changes.

## Syntax and execution

```
<TicketDesk />
```

1. Split the screen into a desk and a badge. React calls each function to compute its output.
2. On a click, set queues a render. The next call sees a new boolean and returns a different label.
3. React commits the changed text. Inspect the button in Elements to see that the DOM node survives.

## Code walkthrough

### 1. Badge

Return one heading. A heading reads React Summit. Find the returned JSX and identify which values determine its output.

### 2. Ticket count

Insert the computed remaining capacity. 30 minus 12 leaves 18 seats. Find the returned JSX and identify which values determine its output.

### 3. Ticket desk

Click to change the data driving the label. Reserve switches to Release and a second click restores Reserve. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Guest badge

Type to personalize a badge. An empty field greets guest and typing Mira greets Mira. Trace `useState`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Changing DOM text manually can conflict with React. Render from data.

## Recap

Model a ticket desk as components. Explain why Declarative rendering matters in this example and demonstrate the result without looking at the solution.
