# Redux Toolkit

**Prerequisites** — Complete day 21 and run the development server.

## Objective

Share a cart between distant views. Think of a central inventory desk. configureStore helps you do this. Combines reducers and enables middleware and Redux DevTools for inspecting actions.

## How it works

- **configureStore** — Combines reducers and enables middleware and Redux DevTools for inspecting actions.
- **Provider** — Exposes a store to nested React Redux hooks.
- **createSlice** — Generates action creators and a reducer using Immer for draft updates.
- **useSelector** — Subscribes to selected state while useDispatch returns the action dispatcher.
- **createAsyncThunk** — Produces pending, fulfilled and rejected actions for asynchronous work.

## Syntax and execution

```
dispatch(cart.actions.add())
```

1. createSlice builds a named action creator for each reducer. configureStore connects the reducer to a single state tree.
2. Wrap consumers in Provider. The button dispatches an action and useSelector reads the resulting count.
3. Inspect pending, fulfilled and rejected events in Redux DevTools. Put API requests in thunks and pure transitions in reducers.

## Code walkthrough

### 1. Slice

Run a generated reducer with its own action. The generated hit action produces 1. Trace `createSlice`. Find the returned JSX and identify which values determine its output.

### 2. Connected counter

Dispatch to a store inside a provider. Every click increases the cart count. Trace `createSlice` → `configureStore` → `useDispatch` → `useSelector` → `dispatch`. Find the returned JSX and identify which values determine its output.

### 3. Async inventory

Track thunk lifecycle in extraReducers. Loading resolves to 6 products or Failed. Trace `createSlice` → `configureStore` → `useDispatch` → `useSelector` → `dispatch`. Find the returned JSX and identify which values determine its output.

### 4. Draft update

Append an item using Immer syntax. The new array contains Book. Trace `createSlice`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Selecting the whole store triggers unrelated renders. Select only needed fields.

## Recap

Share a cart between distant views. Explain why createSlice matters in this example and demonstrate the result without looking at the solution.
