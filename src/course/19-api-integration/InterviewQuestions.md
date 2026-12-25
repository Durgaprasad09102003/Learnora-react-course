# Interview practice

### 1. How does REST work?

Models resources with URLs and uses GET to read, POST to create, PATCH to edit and DELETE to remove.

### 2. How does JSON work?

Encodes data as text that response.json() parses asynchronously.

### 3. How does Fetch work?

Resolves on HTTP failures so check response.ok before reading data.

### 4. How does Axios work?

Exposes parsed response.data and rejects unsuccessful statuses by default.

### 5. How does AbortController work?

Signals cancellation to requests when inputs change or the view closes.

### 6. What would you check if the demo behaved unexpectedly?

Old responses can overwrite new results. Abort on cleanup and ignore stale replies. Compare against this outcome. A post title replaces Loading or the offline sample appears.
