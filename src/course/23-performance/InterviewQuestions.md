# Interview practice

### 1. How does React.memo work?

Can skip child renders with unchanged props while useCallback caches a function identity.

### 2. How does useMemo work?

Caches a calculation until dependencies change and should follow measurement with React DevTools Profiler.

### 3. How does lazy work?

Defers module loading for code splitting while Suspense displays a pending fallback.

### 4. How does useTransition work?

Marks updates as interruptible while useDeferredValue lets expensive output lag behind input.

### 5. How does useActionState work?

Tracks action results and pending state while useOptimistic previews changes and use reads a resource such as a cached promise or context.

### 6. What would you check if the demo behaved unexpectedly?

Memoizing cheap work adds overhead. Profile before and after. Compare against this outcome. A vote appears immediately while Saving is visible then remains committed.
