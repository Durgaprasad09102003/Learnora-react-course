# Forms and validation

**Prerequisites** — Complete day 11 and run the development server.

## Objective

Validate a registration form. Think of a clerk checking required fields. Controlled field helps you do this. Reads value or checked from React state and updates via onChange.

## How it works

- **Controlled field** — Reads value or checked from React state and updates via onChange.
- **Uncontrolled field** — Keeps its current input in the DOM for FormData or a ref to read.
- **Radio group** — Shares a name for one choice while checkboxes allow independent choices.
- **register** — Connects React Hook Form to an input with validation rules.
- **handleSubmit** — Runs the success callback after validation and exposes failures through formState.errors.

## Syntax and execution

```
<input {...register('email', {required: 'Enter email'})} />
```

1. Spreading registration connects a name, ref and handlers. Native input type determines browser behavior.
2. handleSubmit validates the registered fields before calling the success callback. Inspect errors.email?.message on failure.
3. Try an empty submission, then correct the email but leave consent unchecked. Explain why server validation would still be necessary.

## Code walkthrough

### 1. Controlled text

Mirror an edited name. The typed name appears beside the field. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 2. FormData

Read an uncontrolled selection at submit. Choosing Pune and submitting prints Pune. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 3. Registration

Validate email and consent before displaying success. Invalid submissions explain the first error and valid consent shows the email. Trace `useForm` → `useState`. Find the returned JSX and identify which values determine its output.

### 4. Feedback

Combine radio selection with required comments. Review combines the chosen rating and note. Trace `useState` → `map`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Undefined initial values switch modes. Start controlled text at an empty string.

## Recap

Validate a registration form. Explain why Radio group matters in this example and demonstrate the result without looking at the solution.
