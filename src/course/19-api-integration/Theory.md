# API integration

**Prerequisites** — Complete day 18 and run the development server.

## Objective

Load remote data with recovery. Think of a courier who can cancel a delivery. REST helps you do this. Models resources with URLs and uses GET to read, POST to create, PATCH to edit and DELETE to remove.

## How it works

- **REST** — Models resources with URLs and uses GET to read, POST to create, PATCH to edit and DELETE to remove.
- **JSON** — Encodes data as text that response.json() parses asynchronously.
- **Fetch** — Resolves on HTTP failures so check response.ok before reading data.
- **Axios** — Exposes parsed response.data and rejects unsuccessful statuses by default.
- **AbortController** — Signals cancellation to requests when inputs change or the view closes.

## Syntax and execution

```
const response = await fetch(url, {signal: controller.signal})
```

1. Start in a loading state and create a controller for this request. Use a public URL override at build time.
2. Check the status before awaiting JSON. Network errors and malformed JSON can both reach catch.
3. Ignore stale responses on cleanup. Simulate offline mode and verify a labeled sample appears. Axios accepts the same signal option.

## Code walkthrough

### 1. Fetch local

Load a JSON array with cancellation. The first product is Field notes. Trace `useFetch`. Find the returned JSX and identify which values determine its output.

### 2. Axios

Load products on demand and handle errors. Ready changes to a list of six names. Trace `useState` → `map`. Find the returned JSX and identify which values determine its output.

### 3. Public posts

Request a post with a timeout and offline example. A post title replaces Loading or the offline sample appears. Trace `useState` → `useEffect` → `setTimeout` → `fetch`. Find the returned JSX and identify which values determine its output.

### 4. Missing resource

Inspect an HTTP error or invalid JSON. A failed lookup reports an HTTP or JSON parsing error. Trace `useFetch`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Old responses can overwrite new results. Abort on cleanup and ignore stale replies.

## Recap

Load remote data with recovery. Explain why Fetch matters in this example and demonstrate the result without looking at the solution.
