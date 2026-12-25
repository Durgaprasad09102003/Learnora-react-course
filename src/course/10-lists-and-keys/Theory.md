# Lists and keys

**Prerequisites** — Complete day 9 and run the development server.

## Objective

Edit a stable collection. Think of a roster with permanent IDs. map helps you do this. Converts each record into a row or replaces a matching record.

## How it works

- **map** — Converts each record into a row or replaces a matching record.
- **filter** — Produces a subset for search or deletion without changing the original.
- **key** — Identifies a sibling across insertions and reordering.
- **Stable ID** — Stays attached to an item even when its index changes.
- **Array spread** — Appends a new record while retaining the original array.

## Syntax and execution

```
rows.map(row => <Row key={row.id} item={row} />)
```

1. Give each new record an ID when accepting it. Put key on the outer element returned directly from map.
2. React uses key internally. Pass an explicit item or id as well when the child needs to read it.
3. Remove the first record and observe the next input. An index key could transfer the previous row's local state.

## Code walkthrough

### 1. Roster

Render unique names as keyed rows. Mira and Kai appear once each. Trace `map`. Find the returned JSX and identify which values determine its output.

### 2. Remove

Filter out a selected ID. Removing all three leaves Empty. Trace `useState` → `map` → `filter`. Find the returned JSX and identify which values determine its output.

### 3. Editable rows

Append a stable ID then replace only the edited row. Adding another row preserves earlier edited names. Trace `useState` → `map`. Find the returned JSX and identify which values determine its output.

### 4. Search

Derive visible names from a query. Typing S leaves only Sam. Trace `useState` → `filter` → `map`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Random keys remount inputs on every render. Generate IDs when creating records.

## Recap

Edit a stable collection. Explain why key matters in this example and demonstrate the result without looking at the solution.
