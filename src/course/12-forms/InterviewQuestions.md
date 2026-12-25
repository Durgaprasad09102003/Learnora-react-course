# Interview practice

### 1. How does Controlled field work?

Reads value or checked from React state and updates via onChange.

### 2. How does Uncontrolled field work?

Keeps its current input in the DOM for FormData or a ref to read.

### 3. How does Radio group work?

Shares a name for one choice while checkboxes allow independent choices.

### 4. How does register work?

Connects React Hook Form to an input with validation rules.

### 5. How does handleSubmit work?

Runs the success callback after validation and exposes failures through formState.errors.

### 6. What would you check if the demo behaved unexpectedly?

Undefined initial values switch modes. Start controlled text at an empty string. Compare against this outcome. Invalid submissions explain the first error and valid consent shows the email.
