# Interview practice

### 1. How does BrowserRouter work?

Connects the view tree to browser history and the address bar.

### 2. How does Routes work?

Matches Route patterns including a wildcard for a 404 page.

### 3. How does NavLink work?

Provides active state for navigation while Link changes location without a reload.

### 4. How does useParams work?

Reads dynamic path segments while useSearchParams manages query values.

### 5. How does Outlet work?

Renders the matched child inside a layout or a protected route after a guard.

### 6. What would you check if the demo behaved unexpectedly?

Relative links can resolve against the wrong parent. Check the matched route before calling useNavigate. Compare against this outcome. Item opens ID 42 while Back restores Catalog.
