# Instructor guide

Use a fresh browser profile for class. Each lesson lasts 120 minutes. Paths below are relative to src/course.

## Day 1 — Introduction to React

Objective — Model a ticket desk as components. Open 01-introduction/ in VS Code.

- 15 min revision — Ask students to describe an HTML element.
- 30 min theory — Open Theory.md. Start with a blueprint for a changing storefront, then explain React library, SPA, Declarative rendering, Virtual DOM, Reconciliation.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Return one heading), Example02.jsx (Insert the computed remaining capacity), Example03.jsx (Click to change the data driving the label).
- 20 min practice — Open Exercise.jsx. Type to personalize a badge. Compare Solution.jsx. Watch for this difficulty — Changing DOM text manually can conflict with React. Render from data.
- 10 min discussion — How does Virtual DOM work? What changes if you omit SPA? Assign Assignment.md — Build a conference badge with availability.

Expected outcome — Students can independently model a ticket desk as components and explain the resulting view.

## Day 2 — Environment setup

Objective — Trace a module from disk to screen. Open 02-environment-setup/ in VS Code.

- 15 min revision — Review Type to personalize a badge.
- 30 min theory — Open Theory.md. Start with a kitchen with a recipe and locked ingredient list, then explain Node.js, package.json, node_modules, Vite, main.jsx.
- 45 min coding — Run npm run dev in one terminal. In another run node -v then npm -v then npm install. Demonstrate Example01.jsx (Read the HTML root identifier), Example02.jsx (Read the Vite mode embedded during compilation), Example03.jsx (Click to import React and inspect its version).
- 20 min practice — Open Exercise.jsx. Resolve a public file against the Vite base path. Compare Solution.jsx. Watch for this difficulty — Running npm outside the project misses the manifest. Check the VS Code terminal path.
- 10 min discussion — How does Vite work? What changes if you omit package.json? Assign Assignment.md — Create a separate greeting module and verify hot updates.

Expected outcome — Students can independently trace a module from disk to screen and explain the resulting view.

## Day 3 — JavaScript essentials

Objective — Transform records without mutation. Open 03-javascript-essentials/ in VS Code.

- 15 min revision — Review Resolve a public file against the Vite base path.
- 30 min theory — Open Theory.md. Start with a spreadsheet with calculated columns, then explain const, Destructuring, Spread, Array methods, await.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Spread a record and override one field), Example02.jsx (Filter passing scores then sum them), Example03.jsx (Resolve a promise then display the first match).
- 20 min practice — Open Exercise.jsx. Map scores into doubled values. Compare Solution.jsx. Watch for this difficulty — Reading a missing nested field throws. Use optional chaining like user?.name.
- 10 min discussion — How does Array methods work? What changes if you omit Destructuring? Assign Assignment.md — Summarize passing scores using arrow functions and format the result with a template literal in an exported ES module.

Expected outcome — Students can independently transform records without mutation and explain the resulting view.

## Day 4 — Writing JSX

Objective — Compose a profile using expressions. Open 04-jsx/ in VS Code.

- 15 min revision — Review Map scores into doubled values.
- 30 min theory — Open Theory.md. Start with a letter with calculated blanks, then explain JSX transform, Fragment, Curly braces, className, style.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Evaluate a multiplication inside text), Example02.jsx (Group two elements and apply a class), Example03.jsx (Change a style object with a color picker).
- 20 min practice — Open Exercise.jsx. Show a formatted total alongside a caption. Compare Solution.jsx. Watch for this difficulty — Mismatched nesting fails compilation. Close inner tags first and self-close inputs.
- 10 min discussion — How does className work? What changes if you omit Fragment? Assign Assignment.md — Build a styled invoice with calculated tax.

Expected outcome — Students can independently compose a profile using expressions and explain the resulting view.

## Day 5 — Components

Objective — Compose reusable cards. Open 05-components/ in VS Code.

- 15 min revision — Review Show a formatted total alongside a caption.
- 30 min theory — Open Theory.md. Start with a set of interchangeable building blocks, then explain Function component, Composition, Default export, Named export, Legacy class.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Render a reusable status label), Example02.jsx (Reuse a named child twice), Example03.jsx (Toggle a composed detail view).
- 20 min practice — Open Exercise.jsx. Reuse a metric for two values. Compare Solution.jsx. Watch for this difficulty — Lowercase tags denote host elements. Capitalize custom names and define them outside parents.
- 10 min discussion — How does Named export work? What changes if you omit Composition? Assign Assignment.md — Compose a dashboard from reusable metric cards.

Expected outcome — Students can independently compose reusable cards and explain the resulting view.

## Day 6 — Props and data flow

Objective — Pass values down and events up. Open 06-props/ in VS Code.

- 15 min revision — Review Reuse a metric for two values.
- 30 min theory — Open Theory.md. Start with a menu and a call bell, then explain Props, Default parameter, children, Callback prop, Prop drilling.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Compare omitted and explicit props), Example02.jsx (Wrap nested content in a fieldset), Example03.jsx (Ask a parent to select a plan).
- 20 min practice — Open Exercise.jsx. Format an amount with a default currency. Compare Solution.jsx. Watch for this difficulty — Mutating inputs hides ownership. Let the parent update its data.
- 10 min discussion — How does Callback prop work? What changes if you omit Default parameter? Assign Assignment.md — Create a selectable pricing card with a default currency.

Expected outcome — Students can independently pass values down and events up and explain the resulting view.

## Day 7 — State and updates

Objective — Model a shopping basket. Open 07-state/ in VS Code.

- 15 min revision — Review Format an amount with a default currency.
- 30 min theory — Open Theory.md. Start with a snapshot taken after each order, then explain useState, Functional update, Batching, Immutable update, Lifting state.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Increment from the latest value), Example02.jsx (Queue two increments for one click), Example03.jsx (Replace an object and its nested array together).
- 20 min practice — Open Exercise.jsx. Share a count between two controls. Compare Solution.jsx. Watch for this difficulty — Pushing into state reuses its reference. Return a new array.
- 10 min discussion — How does Immutable update work? What changes if you omit Functional update? Assign Assignment.md — Build synchronized quantity controls with a total.

Expected outcome — Students can independently model a shopping basket and explain the resulting view.

## Day 8 — Event handling

Objective — Respond to user input. Open 08-event-handling/ in VS Code.

- 15 min revision — Review Share a count between two controls.
- 30 min theory — Open Theory.md. Start with a doorbell wired to a handler, then explain onClick, onChange, preventDefault, stopPropagation, onKeyDown.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Send a chosen label to a handler), Example02.jsx (Show the last key pressed), Example03.jsx (Compare clicks on the container and inner button).
- 20 min practice — Open Exercise.jsx. Prevent navigation and show the submitted message. Compare Solution.jsx. Watch for this difficulty — Calling a setter during render can loop. Pass an arrow function.
- 10 min discussion — How does stopPropagation work? What changes if you omit onChange? Assign Assignment.md — Add keyboard submission and a cancel button to a message editor.

Expected outcome — Students can independently respond to user input and explain the resulting view.

## Day 9 — Conditional rendering

Objective — Choose a view for each request state. Open 09-conditional-rendering/ in VS Code.

- 15 min revision — Review Prevent navigation and show the submitted message.
- 30 min theory — Open Theory.md. Start with a traffic signal, then explain Early return, Ternary, Logical AND, Loading view, Empty view.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Choose a label from a flag), Example02.jsx (Show detail only while selected), Example03.jsx (Cycle through pending, empty and ready).
- 20 min practice — Open Exercise.jsx. Switch between separate views using an early return. Compare Solution.jsx. Watch for this difficulty — Zero before && renders a digit. Compare length to zero or use if/else.
- 10 min discussion — How does Loading view work? What changes if you omit Ternary? Assign Assignment.md — Build a results panel with loading, empty and success states.

Expected outcome — Students can independently choose a view for each request state and explain the resulting view.

## Day 10 — Lists and keys

Objective — Edit a stable collection. Open 10-lists-and-keys/ in VS Code.

- 15 min revision — Review Switch between separate views using an early return.
- 30 min theory — Open Theory.md. Start with a roster with permanent IDs, then explain map, filter, key, Stable ID, Array spread.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Render unique names as keyed rows), Example02.jsx (Filter out a selected ID), Example03.jsx (Append a stable ID then replace only the edited row).
- 20 min practice — Open Exercise.jsx. Derive visible names from a query. Compare Solution.jsx. Watch for this difficulty — Random keys remount inputs on every render. Generate IDs when creating records.
- 10 min discussion — How does Stable ID work? What changes if you omit filter? Assign Assignment.md — Build a reading list with add, remove and rename.

Expected outcome — Students can independently edit a stable collection and explain the resulting view.

## Day 11 — Styling React

Objective — Design responsive panels. Open 11-styling/ in VS Code.

- 15 min revision — Review Derive visible names from a query.
- 30 min theory — Open Theory.md. Start with a shared paint palette, then explain External CSS, CSS Modules, Flexbox, Grid, CSS variable.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Use the shared accent selector), Example02.jsx (Space siblings across one axis), Example03.jsx (Change the minimum track width using a slider).
- 20 min practice — Open Exercise.jsx. Use a module class for a local border. Compare Solution.jsx. Watch for this difficulty — Fixed widths overflow narrow screens. Use flexible tracks.
- 10 min discussion — How does Grid work? What changes if you omit CSS Modules? Assign Assignment.md — Style a responsive gallery with selectable accent colors.

Expected outcome — Students can independently design responsive panels and explain the resulting view.

## Day 12 — Forms and validation

Objective — Validate a registration form. Open 12-forms/ in VS Code.

- 15 min revision — Review Use a module class for a local border.
- 30 min theory — Open Theory.md. Start with a clerk checking required fields, then explain Controlled field, Uncontrolled field, Radio group, register, handleSubmit.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Mirror an edited name), Example02.jsx (Read an uncontrolled selection at submit), Example03.jsx (Validate email and consent before displaying success).
- 20 min practice — Open Exercise.jsx. Combine radio selection with required comments. Compare Solution.jsx. Watch for this difficulty — Undefined initial values switch modes. Start controlled text at an empty string.
- 10 min discussion — How does register work? What changes if you omit Uncontrolled field? Assign Assignment.md — Combine email, select, radio, checkbox and textarea with readable errors.

Expected outcome — Students can independently validate a registration form and explain the resulting view.

## Day 13 — Effects and cleanup

Objective — Synchronize a timer with a view. Open 13-use-effect/ in VS Code.

- 15 min revision — Review Combine radio selection with required comments.
- 30 min theory — Open Theory.md. Start with a subscription with a cancellation slip, then explain useEffect, Dependency array, Cleanup, Strict Mode, Infinite loop.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Wait one second before showing a message), Example02.jsx (Track online status and detach both listeners), Example03.jsx (Restart the interval only when running changes).
- 20 min practice — Open Exercise.jsx. Replace the pending timeout after each edit. Compare Solution.jsx. Watch for this difficulty — Omitting dependencies leaves stale closures. Include inputs and derive pure values during render.
- 10 min discussion — How does Strict Mode work? What changes if you omit Dependency array? Assign Assignment.md — Build a pausable timer that cleans up on navigation.

Expected outcome — Students can independently synchronize a timer with a view and explain the resulting view.

## Day 14 — Refs and focus

Objective — Preserve values between renders. Open 14-use-ref/ in VS Code.

- 15 min revision — Review Replace the pending timeout after each edit.
- 30 min theory — Open Theory.md. Start with a private notebook beside the screen, then explain useRef, current, DOM ref, focus(), Previous value.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Use the current element from a button), Example02.jsx (Record clicks separately from the displayed snapshot), Example03.jsx (Save the last text before applying an edit).
- 20 min practice — Open Exercise.jsx. Highlight the full field using a DOM ref. Compare Solution.jsx. Watch for this difficulty — Displaying a changing ref alone leaves stale UI. Use state for visible output.
- 10 min discussion — How does focus() work? What changes if you omit current? Assign Assignment.md — Build an editor with focus and undo.

Expected outcome — Students can independently preserve values between renders and explain the resulting view.

## Day 15 — Context API

Objective — Share a theme across descendants. Open 15-use-context/ in VS Code.

- 15 min revision — Review Highlight the full field using a DOM ref.
- 30 min theory — Open Theory.md. Start with a room broadcasting one language, then explain createContext, Provider, useContext, Context update, Scoped state.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Read context without a provider), Example02.jsx (Provide a closer value to a child), Example03.jsx (Pass a changing color through context).
- 20 min practice — Open Exercise.jsx. Read different values from sibling providers. Compare Solution.jsx. Watch for this difficulty — Fresh object values can refresh every reader. Split unrelated channels.
- 10 min discussion — How does Context update work? What changes if you omit Provider? Assign Assignment.md — Create a nested theme switcher without prop drilling.

Expected outcome — Students can independently share a theme across descendants and explain the resulting view.

## Day 16 — Reducers

Objective — Coordinate complex state transitions. Open 16-use-reducer/ in VS Code.

- 15 min revision — Review Read different values from sibling providers.
- 30 min theory — Open Theory.md. Start with a ledger processing transaction slips, then explain Reducer, Action, dispatch, Initial state, Immutable transition.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Dispatch a numeric increment), Example02.jsx (Branch on the event type), Example03.jsx (Reject withdrawals beyond available funds).
- 20 min practice — Open Exercise.jsx. Dispatch a new label into an immutable queue. Compare Solution.jsx. Watch for this difficulty — Missing returns produce undefined. Handle unknown actions explicitly.
- 10 min discussion — How does Initial state work? What changes if you omit Action? Assign Assignment.md — Implement deposit, withdrawal and reset with no negative balance.

Expected outcome — Students can independently coordinate complex state transitions and explain the resulting view.

## Day 17 — Custom hooks

Objective — Extract reusable behavior. Open 17-custom-hooks/ in VS Code.

- 15 min revision — Review Dispatch a new label into an immutable queue.
- 30 min theory — Open Theory.md. Start with a recipe used in independent kitchens, then explain Custom hook, Rules of Hooks, Debounce, Window subscription, Hook naming.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Toggle a separate counter label), Example02.jsx (Debounce a persistent text field), Example03.jsx (Combine viewport and fetch hooks).
- 20 min practice — Open Exercise.jsx. Prove hook calls are independent. Compare Solution.jsx. Watch for this difficulty — Calling hooks conditionally changes their order. Move the condition inside the effect.
- 10 min discussion — How does Window subscription work? What changes if you omit Rules of Hooks? Assign Assignment.md — Combine persistent search with a debounced result and viewport readout.

Expected outcome — Students can independently extract reusable behavior and explain the resulting view.

## Day 18 — React Router

Objective — Connect nested views to URLs. Open 18-react-router/ in VS Code.

- 15 min revision — Review Prove hook calls are independent.
- 30 min theory — Open Theory.md. Start with a directory with labeled rooms, then explain BrowserRouter, Routes, NavLink, useParams, Outlet.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Read the lesson ID from the parent route), Example02.jsx (Store the current filter in the URL), Example03.jsx (Follow a child link while retaining the layout).
- 20 min practice — Open Exercise.jsx. Navigate to the dashboard programmatically. Compare Solution.jsx. Watch for this difficulty — Relative links can resolve against the wrong parent. Check the matched route before calling useNavigate.
- 10 min discussion — How does useParams work? What changes if you omit Routes? Assign Assignment.md — Build a nested catalog with searchable links and a missing item view.

Expected outcome — Students can independently connect nested views to URLs and explain the resulting view.

## Day 19 — API integration

Objective — Load remote data with recovery. Open 19-api-integration/ in VS Code.

- 15 min revision — Review Navigate to the dashboard programmatically.
- 30 min theory — Open Theory.md. Start with a courier who can cancel a delivery, then explain REST, JSON, Fetch, Axios, AbortController.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Load a JSON array with cancellation), Example02.jsx (Load products on demand and handle errors), Example03.jsx (Request a post with a timeout and offline example).
- 20 min practice — Open Exercise.jsx. Inspect an HTTP error or invalid JSON. Compare Solution.jsx. Watch for this difficulty — Old responses can overwrite new results. Abort on cleanup and ignore stale replies.
- 10 min discussion — How does Axios work? What changes if you omit JSON? Assign Assignment.md — Fetch users with a loading indicator and local fallback using a public VITE_ environment variable.

Expected outcome — Students can independently load remote data with recovery and explain the resulting view.

## Day 20 — Student management

Objective — Maintain a validated student roster. Open 20-crud-operations/ in VS Code.

- 15 min revision — Review Inspect an HTTP error or invalid JSON.
- 30 min theory — Open Theory.md. Start with a school register, then explain Create, Read, Update, Delete, Mock service.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Display mock records by ID), Example02.jsx (Require a two-letter name), Example03.jsx (Create, filter, edit and delete local students).
- 20 min practice — Open Exercise.jsx. Count students matching a chosen group. Compare Solution.jsx. Watch for this difficulty — Editing by filtered index changes the wrong student. Track IDs.
- 10 min discussion — How does Delete work? What changes if you omit Read? Assign Assignment.md — Add enrollment counts and duplicate protection to the roster.

Expected outcome — Students can independently maintain a validated student roster and explain the resulting view.

## Day 21 — Browser storage

Objective — Persist a preference across reloads. Open 21-local-storage/ in VS Code.

- 15 min revision — Review Count students matching a chosen group.
- 30 min theory — Open Theory.md. Start with a labeled drawer in one browser, then explain localStorage, sessionStorage, JSON.stringify, JSON.parse, Quota.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Round-trip a record through JSON), Example02.jsx (Write a tab-specific message), Example03.jsx (Restore saved text on mount).
- 20 min practice — Open Exercise.jsx. Persist or clear a draft. Compare Solution.jsx. Watch for this difficulty — Storage can be blocked or edited. Catch failures and keep secrets out.
- 10 min discussion — How does JSON.parse work? What changes if you omit sessionStorage? Assign Assignment.md — Save a draft and offer a clear action.

Expected outcome — Students can independently persist a preference across reloads and explain the resulting view.

## Day 22 — Redux Toolkit

Objective — Share a cart between distant views. Open 22-redux-toolkit/ in VS Code.

- 15 min revision — Review Persist or clear a draft.
- 30 min theory — Open Theory.md. Start with a central inventory desk, then explain configureStore, Provider, createSlice, useSelector, createAsyncThunk.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Run a generated reducer with its own action), Example02.jsx (Dispatch to a store inside a provider), Example03.jsx (Track thunk lifecycle in extraReducers).
- 20 min practice — Open Exercise.jsx. Append an item using Immer syntax. Compare Solution.jsx. Watch for this difficulty — Selecting the whole store triggers unrelated renders. Select only needed fields.
- 10 min discussion — How does useSelector work? What changes if you omit Provider? Assign Assignment.md — Create a cart slice with quantity controls and asynchronous inventory.

Expected outcome — Students can independently share a cart between distant views and explain the resulting view.

## Day 23 — Performance and modern React

Objective — Measure and prioritize expensive renders. Open 23-performance/ in VS Code.

- 15 min revision — Review Append an item using Immer syntax.
- 30 min theory — Open Theory.md. Start with a priority lane for urgent input, then explain React.memo, useMemo, lazy, useTransition, useActionState.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Defer filtering until urgent typing is painted), Example02.jsx (Keep a memoized child callback stable), Example03.jsx (Preview a vote while a form action settles).
- 20 min practice — Open Exercise.jsx. Load another component on a transition. Compare Solution.jsx. Watch for this difficulty — Memoizing cheap work adds overhead. Profile before and after.
- 10 min discussion — How does useTransition work? What changes if you omit useMemo? Assign Assignment.md — Compare a large filtered list with deferred rendering.

Expected outcome — Students can independently measure and prioritize expensive renders and explain the resulting view.

## Day 24 — Error handling and debugging

Objective — Recover from a failed view. Open 24-error-handling/ in VS Code.

- 15 min revision — Review Load another component on a transition.
- 30 min theory — Open Theory.md. Start with a circuit breaker around one room, then explain try/catch, Error boundary, Network panel, React DevTools, ESLint.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Catch malformed JSON at the point of use), Example02.jsx (Report a missing endpoint), Example03.jsx (Trigger a child failure and retry with a fresh tree).
- 20 min practice — Open Exercise.jsx. Show actionable feedback below an input. Compare Solution.jsx. Watch for this difficulty — Boundaries miss event handler errors. Catch failures inside handlers.
- 10 min discussion — How does React DevTools work? What changes if you omit Error boundary? Assign Assignment.md — Build a retry panel and inspect its failure in browser developer tools.

Expected outcome — Students can independently recover from a failed view and explain the resulting view.

## Day 25 — Demo authentication

Objective — Separate a mock session from access checks. Open 25-authentication/ in VS Code.

- 15 min revision — Review Show actionable feedback below an input.
- 30 min theory — Open Theory.md. Start with a badge and a room permission list, then explain Authentication, Authorization, JWT, Session cookie, Protected route.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Toggle an in-memory demo session), Example02.jsx (Display an editor action only for a simulated role), Example03.jsx (Protect a nested demo view using session context).
- 20 min practice — Open Exercise.jsx. Clear a sample display identity. Compare Solution.jsx. Watch for this difficulty — Client context can be modified. Never rely on mock login for security and invalidate real sessions on logout.
- 10 min discussion — How does Session cookie work? What changes if you omit Authorization? Assign Assignment.md — Create a demo profile with a login form, context and logout.

Expected outcome — Students can independently separate a mock session from access checks and explain the resulting view.

## Day 26 — Testing React

Objective — Verify observable user behavior. Open 26-testing/ in VS Code.

- 15 min revision — Review Clear a sample display identity.
- 30 min theory — Open Theory.md. Start with a rehearsal with a written checklist, then explain Unit test, Component test, Integration test, userEvent, Vitest.
- 45 min coding — Run npm run dev in one terminal. In another run npm test. Demonstrate Example01.jsx (Compare a pure sum to the expected value), Example02.jsx (Observe the accessible button label after clicking), Example03.jsx (Substitute a controlled response for a real request).
- 20 min practice — Open Exercise.jsx. Enable submission only after typing. Compare Solution.jsx. Watch for this difficulty — Missing await can race the UI. Await interactions and use findByRole for delayed elements.
- 10 min discussion — How does userEvent work? What changes if you omit Component test? Assign Assignment.md — Test a counter and a failed request with deterministic mocks.

Expected outcome — Students can independently verify observable user behavior and explain the resulting view.

## Day 27 — TypeScript with React

Objective — Check component contracts before runtime. Open 27-typescript/ in VS Code.

- 15 min revision — Review Enable submission only after typing.
- 30 min theory — Open Theory.md. Start with a form with field types, then explain TSX, interface, Type alias, ChangeEvent, Generic parameter.
- 45 min coding — Run npm run dev in one terminal. In another run npm run typecheck. Demonstrate Example01.jsx (Supply a checked string to a TSX child), Example02.jsx (Update a string through a typed event), Example03.jsx (Infer a row type from its items).
- 20 min practice — Open Exercise.jsx. Store a nullable choice. Compare Solution.jsx. Watch for this difficulty — Types disappear at runtime. Validate external data before trusting it.
- 10 min discussion — How does ChangeEvent work? What changes if you omit interface? Assign Assignment.md — Build a typed selectable list with nullable selection.

Expected outcome — Students can independently check component contracts before runtime and explain the resulting view.

## Day 28 — Mini projects

Objective — Combine hooks in independent apps. Open 28-mini-projects/ in VS Code.

- 15 min revision — Review Store a nullable choice.
- 30 min theory — Open Theory.md. Start with a workshop with ten small stations, then explain Derived total, Interval cleanup, Controlled query, Stable identifier, Mock fallback.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Change the total in either direction), Example02.jsx (Add and complete a task), Example03.jsx (Record purchases and calculate the sum).
- 20 min practice — Open Exercise.jsx. Filter the catalog as you type. Compare Solution.jsx. Watch for this difficulty — String addition concatenates amounts. Convert and validate numbers before summing.
- 10 min discussion — How does Stable identifier work? What changes if you omit Interval cleanup? Assign Assignment.md — Extend two gallery projects with persistence and empty states.

Expected outcome — Students can independently combine hooks in independent apps and explain the resulting view.

## Day 29 — Commerce capstone

Objective — Deliver a responsive storefront. Open 29-final-project/ in VS Code.

- 15 min revision — Review Filter the catalog as you type.
- 30 min theory — Open Theory.md. Start with a shop with a catalog and checkout desk, then explain Catalog, Cart slice, Wishlist, Mock checkout, Persistence.
- 45 min coding — Run npm run dev in one terminal. In another run npm run lint. Demonstrate Example01.jsx (Select a department), Example02.jsx (Multiply line quantities before summing), Example03.jsx (Browse products, register a demo alias and place a simulated order).
- 20 min practice — Open Exercise.jsx. Disable a purchase at the limit. Compare Solution.jsx. Watch for this difficulty — Sorting shared data in place changes other screens. Sort a filtered copy.
- 10 min discussion — How does Mock checkout work? What changes if you omit Cart slice? Assign Assignment.md — Add a stock limit and verify cart restoration and checkout.

Expected outcome — Students can independently deliver a responsive storefront and explain the resulting view.

## Day 30 — Deployment

Objective — Prepare a static production release. Open 30-deployment/ in VS Code.

- 15 min revision — Review Disable a purchase at the limit.
- 30 min theory — Open Theory.md. Start with a dress rehearsal before opening night, then explain Development server, Vite build, Git, Static host, SPA rewrite.
- 45 min coding — Run npm run dev in one terminal. In another run npm run build then npm run preview. Demonstrate Example01.jsx (Distinguish a production preview from development), Example02.jsx (Resolve the catalog for the current origin), Example03.jsx (Check whether a deployed asset parses as JSON).
- 20 min practice — Open Exercise.jsx. Open a lesson in a new document to test rewrites. Compare Solution.jsx. Watch for this difficulty — A refresh 404 often means a missing host rewrite. Test direct lesson URLs after deployment.
- 10 min discussion — How does Static host work? What changes if you omit Vite build? Assign Assignment.md — Preview dist, inspect network errors and prepare a GitHub release checklist.

Expected outcome — Students can independently prepare a static production release and explain the resulting view.
