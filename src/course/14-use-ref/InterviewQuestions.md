# Interview practice

### 1. How does useRef work?

Returns a stable object for a mounted component.

### 2. How does current work?

Holds a mutable value whose assignment alone schedules no render.

### 3. How does DOM ref work?

Receives the mounted element and returns to null on removal.

### 4. How does focus() work?

Moves keyboard input to a mounted control from an event handler.

### 5. How does Previous value work?

Can be recorded in an effect after each change and read in the next handler.

### 6. What would you check if the demo behaved unexpectedly?

Displaying a changing ref alone leaves stale UI. Use state for visible output. Compare against this outcome. Typing abc then undoing restores ab.
