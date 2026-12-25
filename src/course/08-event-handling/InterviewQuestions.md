# Interview practice

### 1. How does onClick work?

Receives a function to run on activation and can wrap a call with arguments.

### 2. How does onChange work?

Reports an edited input through the event target.

### 3. How does preventDefault work?

Stops native behavior such as navigation during onSubmit.

### 4. How does stopPropagation work?

Prevents a bubbling click from reaching ancestor handlers.

### 5. How does onKeyDown work?

Reports a pressed key through event.key.

### 6. What would you check if the demo behaved unexpectedly?

Calling a setter during render can loop. Pass an arrow function. Compare against this outcome. Bubble reports Outer and Stop reports Inner.
