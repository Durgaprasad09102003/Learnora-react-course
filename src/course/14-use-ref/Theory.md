# Refs and focus

**Prerequisites** — Complete day 13 and run the development server.

## Objective

Preserve values between renders. Think of a private notebook beside the screen. useRef helps you do this. Returns a stable object for a mounted component.

## How it works

- **useRef** — Returns a stable object for a mounted component.
- **current** — Holds a mutable value whose assignment alone schedules no render.
- **DOM ref** — Receives the mounted element and returns to null on removal.
- **focus()** — Moves keyboard input to a mounted control from an event handler.
- **Previous value** — Can be recorded in an effect after each change and read in the next handler.

## Syntax and execution

```
const field = useRef(null)
```

1. The ref starts empty because the node does not exist during render. Attach it with ref={field}.
2. After commit the click handler can call field.current?.focus(). React clears the reference when the node leaves.
3. For undo, keep the previous string in a ref and render the current string from state. Capture the old value before calling the setter.

## Code walkthrough

### 1. Focus

Use the current element from a button. Focus moves the caret into Target. Trace `useRef`. Find the returned JSX and identify which values determine its output.

### 2. Hidden counter

Record clicks separately from the displayed snapshot. Recording twice keeps the visible count unchanged until Reveal shows 2. Trace `useRef` → `useState`. Find the returned JSX and identify which values determine its output.

### 3. Previous input

Save the last text before applying an edit. Typing abc then undoing restores ab. Trace `useRef` → `useState`. Find the returned JSX and identify which values determine its output.

### 4. Select text

Highlight the full field using a DOM ref. The entire ABC string is selected. Trace `useRef`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Displaying a changing ref alone leaves stale UI. Use state for visible output.

## Recap

Preserve values between renders. Explain why DOM ref matters in this example and demonstrate the result without looking at the solution.
