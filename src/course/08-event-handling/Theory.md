# Event handling

**Prerequisites** — Complete day 7 and run the development server.

## Objective

Respond to user input. Think of a doorbell wired to a handler. onClick helps you do this. Receives a function to run on activation and can wrap a call with arguments.

## How it works

- **onClick** — Receives a function to run on activation and can wrap a call with arguments.
- **onChange** — Reports an edited input through the event target.
- **preventDefault** — Stops native behavior such as navigation during onSubmit.
- **stopPropagation** — Prevents a bubbling click from reaching ancestor handlers.
- **onKeyDown** — Reports a pressed key through event.key.

## Syntax and execution

```
onClick={() => choose('L')}
```

1. The arrow postpones choose until activation. Passing choose directly would give it the event object.
2. Read currentTarget for the element handling the event and target for its origin. Inspect both in a bubbling click.
3. A form submission has a browser default. Cancel it before updating local UI. Stopping propagation alone leaves that default intact.

## Code walkthrough

### 1. Arguments

Send a chosen label to a handler. Choosing large changes M to L. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 2. Keyboard

Show the last key pressed. Pressing Enter shows Enter. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Bubbling

Compare clicks on the container and inner button. Bubble reports Outer and Stop reports Inner. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Submit

Prevent navigation and show the submitted message. The message appears without a page reload. Trace `useState`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Calling a setter during render can loop. Pass an arrow function.

## Recap

Respond to user input. Explain why preventDefault matters in this example and demonstrate the result without looking at the solution.
