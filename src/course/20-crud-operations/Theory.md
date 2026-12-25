# Student management

**Prerequisites** — Complete day 19 and run the development server.

## Objective

Maintain a validated student roster. Think of a school register. Create helps you do this. Validates input and allocates a fresh identifier before insertion.

## How it works

- **Create** — Validates input and allocates a fresh identifier before insertion.
- **Read** — Derives matching rows from the full collection using search and filters.
- **Update** — Replaces the matching record while preserving its identifier.
- **Delete** — Removes the selected ID and clears obsolete edit state.
- **Mock service** — Simulates operations locally without production durability or shared database guarantees.

## Syntax and execution

```
rows.map(row => row.id === id ? edited : row)
```

1. Keep the complete list separate from the visible filtered subset. Store an editing ID and draft fields.
2. On submit trim the name, reject duplicates except the current record and create an ID only for a new student.
3. Reset the form after saving. Change a filter to confirm edits survived. Reloading discards this in-memory mock.

## Code walkthrough

### 1. Read students

Display mock records by ID. Ravi appears once. Trace `map`. Find the returned JSX and identify which values determine its output.

### 2. Validate

Require a two-letter name. A one-letter name produces Too short. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Student manager

Create, filter, edit and delete local students. Adding Jo to B makes Jo visible under B and editing preserves the row ID. Trace `useState` → `map` → `filter`. Find the returned JSX and identify which values determine its output.

### 4. Count groups

Count students matching a chosen group. Switching from A to B changes the count from 1 to 2. Trace `useState` → `filter`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Editing by filtered index changes the wrong student. Track IDs.

## Recap

Maintain a validated student roster. Explain why Update matters in this example and demonstrate the result without looking at the solution.
