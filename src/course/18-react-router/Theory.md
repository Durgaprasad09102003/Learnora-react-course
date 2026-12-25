# React Router

**Prerequisites** — Complete day 17 and run the development server.

## Objective

Connect nested views to URLs. Think of a directory with labeled rooms. BrowserRouter helps you do this. Connects the view tree to browser history and the address bar.

## How it works

- **BrowserRouter** — Connects the view tree to browser history and the address bar.
- **Routes** — Matches Route patterns including a wildcard for a 404 page.
- **NavLink** — Provides active state for navigation while Link changes location without a reload.
- **useParams** — Reads dynamic path segments while useSearchParams manages query values.
- **Outlet** — Renders the matched child inside a layout or a protected route after a guard.

## Syntax and execution

```
<Route path="item/:id" element={<Item />} />
```

1. Match the parent with a trailing wildcard if it renders its own descendant Routes. Nested child elements appear at Outlet.
2. A relative Link resolves within the route hierarchy. The item component reads the string id from useParams.
3. Use search parameters for filters that should survive a copied URL. Test a missing path against a wildcard route.

## Code walkthrough

### 1. Path

Read the lesson ID from the parent route. The current route reports lesson 18. Trace `useParams`. Find the returned JSX and identify which values determine its output.

### 2. Query

Store the current filter in the URL. Clicking adds topic=links to the query. Trace `useSearchParams`. Find the returned JSX and identify which values determine its output.

### 3. Nested routes

Follow a child link while retaining the layout. Item opens ID 42 while Back restores Catalog. Trace `useParams`. Find the returned JSX and identify which values determine its output.

### 4. Redirect

Navigate to the dashboard programmatically. The button opens the course dashboard. Trace `useNavigate`. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Relative links can resolve against the wrong parent. Check the matched route before calling useNavigate.

## Recap

Connect nested views to URLs. Explain why NavLink matters in this example and demonstrate the result without looking at the solution.
