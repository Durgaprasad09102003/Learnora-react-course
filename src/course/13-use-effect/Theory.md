# Effects and cleanup

**Prerequisites** — Complete day 12 and run the development server.

## Objective

Synchronize a timer with a view. Think of a subscription with a cancellation slip. useEffect helps you do this. Runs synchronization after a commit for external work such as fetching data.

## How it works

- **useEffect** — Runs synchronization after a commit for external work such as fetching data.
- **Dependency array** — Lists reactive inputs compared by identity or value with Object.is.
- **Cleanup** — Disconnects subscriptions or clears timers before a rerun and on unmount.
- **Strict Mode** — Exercises an extra setup and cleanup cycle in development to reveal leaks.
- **Infinite loop** — Occurs when an effect updates state that changes its own dependencies every time.

## Syntax and execution

```
useEffect(() => { const id = setInterval(tick, 1000); return () => clearInterval(id) }, [tick])
```

1. An effect models an external connection. Create the resource inside setup and capture its handle in the returned function.
2. React cleans up before running setup again with changed inputs. An empty dependency list still allows development replay.
3. Define tick inside the effect when possible. A functional setter can update from the latest count without recreating the interval every second.

## Code walkthrough

### 1. Timeout

Wait one second before showing a message. Waiting changes to Ready after a second. Trace `useState` → `useEffect` → `setTimeout`. Find the returned JSX and identify which values determine its output.

### 2. Subscription

Track online status and detach both listeners. Going offline changes the label when the browser emits offline. Trace `useState` → `useEffect`. Find the returned JSX and identify which values determine its output.

### 3. Pausable timer

Restart the interval only when running changes. Pause freezes elapsed seconds until Start is pressed. Trace `useState` → `useEffect` → `setInterval`. Find the returned JSX and identify which values determine its output.

### 4. Delayed search

Replace the pending timeout after each edit. Output changes about 400 ms after typing stops. Trace `useState` → `useEffect` → `setTimeout`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Omitting dependencies leaves stale closures. Include inputs and derive pure values during render.

## Recap

Synchronize a timer with a view. Explain why Cleanup matters in this example and demonstrate the result without looking at the solution.
