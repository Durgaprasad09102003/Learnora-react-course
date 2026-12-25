# Interview practice

### 1. How does useEffect work?

Runs synchronization after a commit for external work such as fetching data.

### 2. How does Dependency array work?

Lists reactive inputs compared by identity or value with Object.is.

### 3. How does Cleanup work?

Disconnects subscriptions or clears timers before a rerun and on unmount.

### 4. How does Strict Mode work?

Exercises an extra setup and cleanup cycle in development to reveal leaks.

### 5. How does Infinite loop work?

Occurs when an effect updates state that changes its own dependencies every time.

### 6. What would you check if the demo behaved unexpectedly?

Omitting dependencies leaves stale closures. Include inputs and derive pure values during render. Compare against this outcome. Pause freezes elapsed seconds until Start is pressed.
