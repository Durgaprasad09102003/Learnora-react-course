# Interview practice

### 1. How does configureStore work?

Combines reducers and enables middleware and Redux DevTools for inspecting actions.

### 2. How does Provider work?

Exposes a store to nested React Redux hooks.

### 3. How does createSlice work?

Generates action creators and a reducer using Immer for draft updates.

### 4. How does useSelector work?

Subscribes to selected state while useDispatch returns the action dispatcher.

### 5. How does createAsyncThunk work?

Produces pending, fulfilled and rejected actions for asynchronous work.

### 6. What would you check if the demo behaved unexpectedly?

Selecting the whole store triggers unrelated renders. Select only needed fields. Compare against this outcome. Loading resolves to 6 products or Failed.
