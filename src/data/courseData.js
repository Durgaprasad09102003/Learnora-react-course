export default [
  {
    day: 1,
    folder: "01-introduction",
    title: "Introduction to React",
    goal: "Model a ticket desk as components",
    terms: [
      [
        "React library",
        "Describes interactive views while a framework also chooses routing and data conventions",
      ],
      [
        "SPA",
        "Updates one document during navigation while an MPA loads separate documents",
      ],
      [
        "Declarative rendering",
        "Describes the desired screen from data instead of issuing DOM edits",
      ],
      [
        "Virtual DOM",
        "Represents the intended tree in memory while the DOM holds actual browser nodes",
      ],
      [
        "Reconciliation",
        "Compares trees by position, type and key so React can commit necessary changes",
      ],
    ],
    group: "React fundamentals",
    mistake:
      "Changing DOM text manually can conflict with React. Render from data.",
    task: "Build a conference badge with availability",
    demos: [
      {
        name: "Badge",
        action: "Return one heading",
        file: "Example01.jsx",
        steps: [],
        result: "A heading reads React Summit",
      },
      {
        name: "Ticket count",
        action: "Insert the computed remaining capacity",
        file: "Example02.jsx",
        steps: [],
        result: "30 minus 12 leaves 18 seats",
      },
      {
        name: "Ticket desk",
        action: "Click to change the data driving the label",
        file: "Example03.jsx",
        steps: ["useState"],
        result:
          "Reserve switches to Release and a second click restores Reserve",
      },
      {
        name: "Guest badge",
        action: "Type to personalize a badge",
        file: "Solution.jsx",
        steps: ["useState"],
        result: "An empty field greets guest and typing Mira greets Mira",
      },
    ],
  },
  {
    day: 2,
    folder: "02-environment-setup",
    title: "Environment setup",
    goal: "Trace a module from disk to screen",
    terms: [
      [
        "Node.js",
        "Runs development tools outside the browser while npm installs packages",
      ],
      [
        "package.json",
        "Lists scripts and dependency ranges while package-lock.json pins the resolved tree",
      ],
      [
        "node_modules",
        "Contains installed packages that VS Code can resolve for imports",
      ],
      [
        "Vite",
        "Serves modules during development and bundles src for production while public files copy unchanged",
      ],
      [
        "main.jsx",
        "Imports the default export from App.jsx and mounts it into the HTML root",
      ],
    ],
    group: "React fundamentals",
    mistake:
      "Running npm outside the project misses the manifest. Check the VS Code terminal path.",
    task: "Create a separate greeting module and verify hot updates",
    demos: [
      {
        name: "Entry point",
        action: "Read the HTML root identifier",
        file: "Example01.jsx",
        steps: [],
        result: "The mount target reads #root",
      },
      {
        name: "Build mode",
        action: "Read the Vite mode embedded during compilation",
        file: "Example02.jsx",
        steps: [],
        result:
          "Development shows development and preview normally shows production",
      },
      {
        name: "Module loader",
        action: "Click to import React and inspect its version",
        file: "Example03.jsx",
        steps: ["useState"],
        result: "Clicking reveals the installed React version",
      },
      {
        name: "Asset URL",
        action: "Resolve a public file against the Vite base path",
        file: "Solution.jsx",
        steps: [],
        result: "The link opens the six-item JSON catalog",
      },
    ],
  },
  {
    day: 3,
    folder: "03-javascript-essentials",
    title: "JavaScript essentials",
    goal: "Transform records without mutation",
    terms: [
      [
        "const",
        "Prevents reassignment while let permits it and neither freezes an object",
      ],
      [
        "Destructuring",
        "Extracts named fields or array positions while rest collects remaining values",
      ],
      [
        "Spread",
        "Copies enumerable fields or expands items into a new array with shared nested references",
      ],
      [
        "Array methods",
        "map transforms each item, filter keeps matches, find returns the first match and reduce accumulates one result",
      ],
      [
        "await",
        "Pauses an async function until a promise settles and throws on rejection",
      ],
    ],
    group: "React fundamentals",
    mistake:
      "Reading a missing nested field throws. Use optional chaining like user?.name.",
    task: "Summarize passing scores using arrow functions and format the result with a template literal in an exported ES module",
    demos: [
      {
        name: "Object copy",
        action: "Spread a record and override one field",
        file: "Example01.jsx",
        steps: [],
        result: "Devi advances to level 2 without editing user",
      },
      {
        name: "Score pipeline",
        action: "Filter passing scores then sum them",
        file: "Example02.jsx",
        steps: ["filter", "reduce"],
        result: "Only 70 and 90 survive so the sum is 160",
      },
      {
        name: "Async lookup",
        action: "Resolve a promise then display the first match",
        file: "Example03.jsx",
        steps: ["useState", "find"],
        result: "Find member reveals Sam after the promise resolves",
      },
      {
        name: "Double points",
        action: "Map scores into doubled values",
        file: "Solution.jsx",
        steps: ["map"],
        result: "The sequence is 4, 6, 10",
      },
    ],
  },
  {
    day: 4,
    folder: "04-jsx",
    title: "Writing JSX",
    goal: "Compose a profile using expressions",
    terms: [
      [
        "JSX transform",
        "Compiles markup into JavaScript calls that produce React elements",
      ],
      ["Fragment", "Groups adjacent siblings without adding a DOM wrapper"],
      ["Curly braces", "Embed an expression such as a sum inside markup"],
      ["className", "Sets the CSS class attribute on an HTML element"],
      [
        "style",
        "Accepts an object with camelCase properties such as backgroundColor",
      ],
    ],
    group: "React fundamentals",
    mistake:
      "Mismatched nesting fails compilation. Close inner tags first and self-close inputs.",
    task: "Build a styled invoice with calculated tax",
    demos: [
      {
        name: "Expression",
        action: "Evaluate a multiplication inside text",
        file: "Example01.jsx",
        steps: [],
        result: "The subtotal is 100",
      },
      {
        name: "Siblings",
        action: "Group two elements and apply a class",
        file: "Example02.jsx",
        steps: [],
        result: "Invoice and Paid appear as siblings",
      },
      {
        name: "Dynamic styles",
        action: "Change a style object with a color picker",
        file: "Example03.jsx",
        steps: ["useState"],
        result: "The label adopts the selected color",
      },
      {
        name: "Tax line",
        action: "Show a formatted total alongside a caption",
        file: "Solution.jsx",
        steps: [],
        result: "The total is 141.60",
      },
    ],
  },
  {
    day: 5,
    folder: "05-components",
    title: "Components",
    goal: "Compose reusable cards",
    terms: [
      [
        "Function component",
        "Receives props and returns renderable content when React calls it",
      ],
      ["Composition", "Combines smaller views by nesting them inside a parent"],
      [
        "Default export",
        "Allows one primary value imported without braces per module",
      ],
      [
        "Named export",
        "Allows multiple reusable values imported by name with braces",
      ],
      [
        "Legacy class",
        "Extends Component and implements render while new views typically use functions",
      ],
    ],
    group: "React fundamentals",
    mistake:
      "Lowercase tags denote host elements. Capitalize custom names and define them outside parents.",
    task: "Compose a dashboard from reusable metric cards",
    demos: [
      {
        name: "Simple view",
        action: "Render a reusable status label",
        file: "Example01.jsx",
        steps: [],
        result: "The status says Online",
      },
      {
        name: "Composition",
        action: "Reuse a named child twice",
        file: "Example02.jsx",
        steps: [],
        result: "Two star symbols appear",
      },
      {
        name: "Nested panel",
        action: "Toggle a composed detail view",
        file: "Example03.jsx",
        steps: ["useState"],
        result:
          "Activity reveals 12 lessons viewed and hides it on the next click",
      },
      {
        name: "Metrics",
        action: "Reuse a metric for two values",
        file: "Solution.jsx",
        steps: [],
        result: "The same child renders 10 and 21 visits",
      },
    ],
  },
  {
    day: 6,
    folder: "06-props",
    title: "Props and data flow",
    goal: "Pass values down and events up",
    terms: [
      ["Props", "Carry read-only inputs from parent to child in one direction"],
      [
        "Default parameter",
        "Supplies a fallback for missing or undefined destructured inputs",
      ],
      ["children", "Receives content nested between component tags"],
      [
        "Callback prop",
        "Lets a child request a change by calling a function supplied by its parent",
      ],
      [
        "Prop drilling",
        "Forwards values through intermediate components that have no use for them",
      ],
    ],
    group: "React fundamentals",
    mistake: "Mutating inputs hides ownership. Let the parent update its data.",
    task: "Create a selectable pricing card with a default currency",
    demos: [
      {
        name: "Default name",
        action: "Compare omitted and explicit props",
        file: "Example01.jsx",
        steps: [],
        result: "Guest and Asha appear in separate greetings",
      },
      {
        name: "Slot",
        action: "Wrap nested content in a fieldset",
        file: "Example02.jsx",
        steps: [],
        result: "A fieldset surrounds Selected plan",
      },
      {
        name: "Callback",
        action: "Ask a parent to select a plan",
        file: "Example03.jsx",
        steps: ["useState"],
        result: "Upgrade changes Free to Plus",
      },
      {
        name: "Price",
        action: "Format an amount with a default currency",
        file: "Solution.jsx",
        steps: [],
        result: "The missing currency becomes INR",
      },
    ],
  },
  {
    day: 7,
    folder: "07-state",
    title: "State and updates",
    goal: "Model a shopping basket",
    terms: [
      [
        "useState",
        "Returns the current snapshot and a setter starting from an initial value",
      ],
      [
        "Functional update",
        "Computes the next value from the latest queued value",
      ],
      [
        "Batching",
        "Groups multiple updates into fewer renders so a handler still sees its original snapshot",
      ],
      [
        "Immutable update",
        "Replaces objects with spread and arrays with map or filter to preserve old snapshots",
      ],
      [
        "Lifting state",
        "Moves shared data to the closest common parent so siblings agree",
      ],
    ],
    group: "React fundamentals",
    mistake: "Pushing into state reuses its reference. Return a new array.",
    task: "Build synchronized quantity controls with a total",
    demos: [
      {
        name: "Counter",
        action: "Increment from the latest value",
        file: "Example01.jsx",
        steps: ["useState"],
        result: "One click moves 0 to 1",
      },
      {
        name: "Batch",
        action: "Queue two increments for one click",
        file: "Example02.jsx",
        steps: ["useState"],
        result:
          "One click moves 0 to 2 because each updater receives the previous result",
      },
      {
        name: "Basket",
        action: "Replace an object and its nested array together",
        file: "Example03.jsx",
        steps: ["useState"],
        result: "Two additions bring the total to $10",
      },
      {
        name: "Quantity",
        action: "Share a count between two controls",
        file: "Solution.jsx",
        steps: ["useState"],
        result: "The minus button disables at zero",
      },
    ],
  },
  {
    day: 8,
    folder: "08-event-handling",
    title: "Event handling",
    goal: "Respond to user input",
    terms: [
      [
        "onClick",
        "Receives a function to run on activation and can wrap a call with arguments",
      ],
      ["onChange", "Reports an edited input through the event target"],
      [
        "preventDefault",
        "Stops native behavior such as navigation during onSubmit",
      ],
      [
        "stopPropagation",
        "Prevents a bubbling click from reaching ancestor handlers",
      ],
      ["onKeyDown", "Reports a pressed key through event.key"],
    ],
    group: "React fundamentals",
    mistake: "Calling a setter during render can loop. Pass an arrow function.",
    task: "Add keyboard submission and a cancel button to a message editor",
    demos: [
      {
        name: "Arguments",
        action: "Send a chosen label to a handler",
        file: "Example01.jsx",
        steps: ["useState"],
        result: "Choosing large changes M to L",
      },
      {
        name: "Keyboard",
        action: "Show the last key pressed",
        file: "Example02.jsx",
        steps: ["useState"],
        result: "Pressing Enter shows Enter",
      },
      {
        name: "Bubbling",
        action: "Compare clicks on the container and inner button",
        file: "Example03.jsx",
        steps: ["useState"],
        result: "Bubble reports Outer and Stop reports Inner",
      },
      {
        name: "Submit",
        action: "Prevent navigation and show the submitted message",
        file: "Solution.jsx",
        steps: ["useState"],
        result: "The message appears without a page reload",
      },
    ],
  },
  {
    day: 9,
    folder: "09-conditional-rendering",
    title: "Conditional rendering",
    goal: "Choose a view for each request state",
    terms: [
      [
        "Early return",
        "Exits a component before the main view for a special case",
      ],
      ["Ternary", "Selects one of two expressions inline using a condition"],
      [
        "Logical AND",
        "Evaluates its right side only when the left side is truthy",
      ],
      ["Loading view", "Signals a pending operation before data arrives"],
      ["Empty view", "Explains a successful response with zero results"],
    ],
    group: "React fundamentals",
    mistake:
      "Zero before && renders a digit. Compare length to zero or use if/else.",
    task: "Build a results panel with loading, empty and success states",
    demos: [
      {
        name: "Choice",
        action: "Choose a label from a flag",
        file: "Example01.jsx",
        steps: [],
        result: "The true branch displays Active",
      },
      {
        name: "Disclosure",
        action: "Show detail only while selected",
        file: "Example02.jsx",
        steps: ["useState"],
        result: "Toggle reveals and hides Extra context",
      },
      {
        name: "Request states",
        action: "Cycle through pending, empty and ready",
        file: "Example03.jsx",
        steps: ["useState"],
        result:
          "Successive clicks cycle from Loading through No matches and Found one",
      },
      {
        name: "Gate",
        action: "Switch between separate views using an early return",
        file: "Solution.jsx",
        steps: ["useState"],
        result: "Open swaps to Close",
      },
    ],
  },
  {
    day: 10,
    folder: "10-lists-and-keys",
    title: "Lists and keys",
    goal: "Edit a stable collection",
    terms: [
      ["map", "Converts each record into a row or replaces a matching record"],
      [
        "filter",
        "Produces a subset for search or deletion without changing the original",
      ],
      ["key", "Identifies a sibling across insertions and reordering"],
      ["Stable ID", "Stays attached to an item even when its index changes"],
      [
        "Array spread",
        "Appends a new record while retaining the original array",
      ],
    ],
    group: "React fundamentals",
    mistake:
      "Random keys remount inputs on every render. Generate IDs when creating records.",
    task: "Build a reading list with add, remove and rename",
    demos: [
      {
        name: "Roster",
        action: "Render unique names as keyed rows",
        file: "Example01.jsx",
        steps: ["map"],
        result: "Mira and Kai appear once each",
      },
      {
        name: "Remove",
        action: "Filter out a selected ID",
        file: "Example02.jsx",
        steps: ["useState", "map", "filter"],
        result: "Removing all three leaves Empty",
      },
      {
        name: "Editable rows",
        action: "Append a stable ID then replace only the edited row",
        file: "Example03.jsx",
        steps: ["useState", "map"],
        result: "Adding another row preserves earlier edited names",
      },
      {
        name: "Search",
        action: "Derive visible names from a query",
        file: "Solution.jsx",
        steps: ["useState", "filter", "map"],
        result: "Typing S leaves only Sam",
      },
    ],
  },
  {
    day: 11,
    folder: "11-styling",
    title: "Styling React",
    goal: "Design responsive panels",
    terms: [
      [
        "External CSS",
        "Applies reusable selectors through an imported stylesheet",
      ],
      [
        "CSS Modules",
        "Expose locally scoped class names through a .module.css import",
      ],
      ["Flexbox", "Aligns items along one main axis with optional wrapping"],
      [
        "Grid",
        "Organizes rows and columns with responsive tracks such as auto-fit",
      ],
      [
        "CSS variable",
        "Shares a cascading value through var(--accent) that inline styles can override dynamically",
      ],
    ],
    group: "Intermediate React",
    mistake: "Fixed widths overflow narrow screens. Use flexible tracks.",
    task: "Style a responsive gallery with selectable accent colors",
    demos: [
      {
        name: "Class",
        action: "Use the shared accent selector",
        file: "Example01.jsx",
        steps: [],
        result: "Highlight uses the course accent",
      },
      {
        name: "Flex row",
        action: "Space siblings across one axis",
        file: "Example02.jsx",
        steps: [],
        result: "Start and End move to opposite edges",
      },
      {
        name: "Responsive grid",
        action: "Change the minimum track width using a slider",
        file: "Example03.jsx",
        steps: ["useState", "map"],
        result:
          "Larger widths reduce the number of columns when space is limited",
      },
      {
        name: "Scoped style",
        action: "Use a module class for a local border",
        file: "Solution.jsx",
        steps: [],
        result: "Only the local panel gains a dashed border",
      },
    ],
  },
  {
    day: 12,
    folder: "12-forms",
    title: "Forms and validation",
    goal: "Validate a registration form",
    terms: [
      [
        "Controlled field",
        "Reads value or checked from React state and updates via onChange",
      ],
      [
        "Uncontrolled field",
        "Keeps its current input in the DOM for FormData or a ref to read",
      ],
      [
        "Radio group",
        "Shares a name for one choice while checkboxes allow independent choices",
      ],
      [
        "register",
        "Connects React Hook Form to an input with validation rules",
      ],
      [
        "handleSubmit",
        "Runs the success callback after validation and exposes failures through formState.errors",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Undefined initial values switch modes. Start controlled text at an empty string.",
    task: "Combine email, select, radio, checkbox and textarea with readable errors",
    demos: [
      {
        name: "Controlled text",
        action: "Mirror an edited name",
        file: "Example01.jsx",
        steps: ["useState"],
        result: "The typed name appears beside the field",
      },
      {
        name: "FormData",
        action: "Read an uncontrolled selection at submit",
        file: "Example02.jsx",
        steps: ["useState"],
        result: "Choosing Pune and submitting prints Pune",
      },
      {
        name: "Registration",
        action: "Validate email and consent before displaying success",
        file: "Example03.jsx",
        steps: ["useForm", "useState"],
        result:
          "Invalid submissions explain the first error and valid consent shows the email",
      },
      {
        name: "Feedback",
        action: "Combine radio selection with required comments",
        file: "Solution.jsx",
        steps: ["useState", "map"],
        result: "Review combines the chosen rating and note",
      },
    ],
  },
  {
    day: 13,
    folder: "13-use-effect",
    title: "Effects and cleanup",
    goal: "Synchronize a timer with a view",
    terms: [
      [
        "useEffect",
        "Runs synchronization after a commit for external work such as fetching data",
      ],
      [
        "Dependency array",
        "Lists reactive inputs compared by identity or value with Object.is",
      ],
      [
        "Cleanup",
        "Disconnects subscriptions or clears timers before a rerun and on unmount",
      ],
      [
        "Strict Mode",
        "Exercises an extra setup and cleanup cycle in development to reveal leaks",
      ],
      [
        "Infinite loop",
        "Occurs when an effect updates state that changes its own dependencies every time",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Omitting dependencies leaves stale closures. Include inputs and derive pure values during render.",
    task: "Build a pausable timer that cleans up on navigation",
    demos: [
      {
        name: "Timeout",
        action: "Wait one second before showing a message",
        file: "Example01.jsx",
        steps: ["useState", "useEffect", "setTimeout"],
        result: "Waiting changes to Ready after a second",
      },
      {
        name: "Subscription",
        action: "Track online status and detach both listeners",
        file: "Example02.jsx",
        steps: ["useState", "useEffect"],
        result:
          "Going offline changes the label when the browser emits offline",
      },
      {
        name: "Pausable timer",
        action: "Restart the interval only when running changes",
        file: "Example03.jsx",
        steps: ["useState", "useEffect", "setInterval"],
        result: "Pause freezes elapsed seconds until Start is pressed",
      },
      {
        name: "Delayed search",
        action: "Replace the pending timeout after each edit",
        file: "Solution.jsx",
        steps: ["useState", "useEffect", "setTimeout"],
        result: "Output changes about 400 ms after typing stops",
      },
    ],
  },
  {
    day: 14,
    folder: "14-use-ref",
    title: "Refs and focus",
    goal: "Preserve values between renders",
    terms: [
      ["useRef", "Returns a stable object for a mounted component"],
      [
        "current",
        "Holds a mutable value whose assignment alone schedules no render",
      ],
      [
        "DOM ref",
        "Receives the mounted element and returns to null on removal",
      ],
      [
        "focus()",
        "Moves keyboard input to a mounted control from an event handler",
      ],
      [
        "Previous value",
        "Can be recorded in an effect after each change and read in the next handler",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Displaying a changing ref alone leaves stale UI. Use state for visible output.",
    task: "Build an editor with focus and undo",
    demos: [
      {
        name: "Focus",
        action: "Use the current element from a button",
        file: "Example01.jsx",
        steps: ["useRef"],
        result: "Focus moves the caret into Target",
      },
      {
        name: "Hidden counter",
        action: "Record clicks separately from the displayed snapshot",
        file: "Example02.jsx",
        steps: ["useRef", "useState"],
        result:
          "Recording twice keeps the visible count unchanged until Reveal shows 2",
      },
      {
        name: "Previous input",
        action: "Save the last text before applying an edit",
        file: "Example03.jsx",
        steps: ["useRef", "useState"],
        result: "Typing abc then undoing restores ab",
      },
      {
        name: "Select text",
        action: "Highlight the full field using a DOM ref",
        file: "Solution.jsx",
        steps: ["useRef"],
        result: "The entire ABC string is selected",
      },
    ],
  },
  {
    day: 15,
    folder: "15-use-context",
    title: "Context API",
    goal: "Share a theme across descendants",
    terms: [
      [
        "createContext",
        "Defines a channel with a static fallback when no provider exists",
      ],
      ["Provider", "Supplies a value to its descendant subtree"],
      ["useContext", "Reads the nearest matching ancestor value during render"],
      ["Context update", "Refreshes consumers when the supplied value changes"],
      [
        "Scoped state",
        "Keeps a preference local to one branch instead of making all data global",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Fresh object values can refresh every reader. Split unrelated channels.",
    task: "Create a nested theme switcher without prop drilling",
    demos: [
      {
        name: "Fallback",
        action: "Read context without a provider",
        file: "Example01.jsx",
        steps: ["createContext", "useContext"],
        result: "The unprovided context returns light",
      },
      {
        name: "Override",
        action: "Provide a closer value to a child",
        file: "Example02.jsx",
        steps: ["createContext", "useContext"],
        result: "The provider overrides light with dark",
      },
      {
        name: "Theme",
        action: "Pass a changing color through context",
        file: "Example03.jsx",
        steps: ["createContext", "useContext", "useState"],
        result: "Switch alternates teal and tomato",
      },
      {
        name: "Language",
        action: "Read different values from sibling providers",
        file: "Solution.jsx",
        steps: ["createContext", "useContext"],
        result: "EN and FR render side by side",
      },
    ],
  },
  {
    day: 16,
    folder: "16-use-reducer",
    title: "Reducers",
    goal: "Coordinate complex state transitions",
    terms: [
      [
        "Reducer",
        "Purely computes the next state from the current state and an action",
      ],
      ["Action", "Describes an event with a type and optional payload"],
      ["dispatch", "Queues an action for React to process with the reducer"],
      ["Initial state", "Defines the starting shape before the first event"],
      [
        "Immutable transition",
        "Returns a fresh changed object while preserving unrelated fields",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Missing returns produce undefined. Handle unknown actions explicitly.",
    task: "Implement deposit, withdrawal and reset with no negative balance",
    demos: [
      {
        name: "Reducer count",
        action: "Dispatch a numeric increment",
        file: "Example01.jsx",
        steps: ["useReducer"],
        result: "One click adds two",
      },
      {
        name: "Actions",
        action: "Branch on the event type",
        file: "Example02.jsx",
        steps: ["reduce", "useReducer", "dispatch"],
        result: "Reset returns any hit count to zero",
      },
      {
        name: "Ledger",
        action: "Reject withdrawals beyond available funds",
        file: "Example03.jsx",
        steps: ["reduce", "useReducer"],
        result: "Withdrawal at zero leaves the balance unchanged",
      },
      {
        name: "Queue",
        action: "Dispatch a new label into an immutable queue",
        file: "Solution.jsx",
        steps: ["useReducer"],
        result: "Each click appends the next numbered guest",
      },
    ],
  },
  {
    day: 17,
    folder: "17-custom-hooks",
    title: "Custom hooks",
    goal: "Extract reusable behavior",
    terms: [
      [
        "Custom hook",
        "Shares stateful logic while each call owns independent state",
      ],
      [
        "Rules of Hooks",
        "Require ordinary hooks at the top level of components or hooks before early returns",
      ],
      [
        "Debounce",
        "Waits for a quiet interval by replacing the pending timeout",
      ],
      [
        "Window subscription",
        "Tracks resize events and removes the same listener during cleanup",
      ],
      [
        "Hook naming",
        "Uses a use prefix followed by a capital so tooling can check hook calls",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Calling hooks conditionally changes their order. Move the condition inside the effect.",
    task: "Combine persistent search with a debounced result and viewport readout",
    demos: [
      {
        name: "Independent hooks",
        action: "Toggle a separate counter label",
        file: "Example01.jsx",
        steps: ["useCounter", "useToggle"],
        result: "Two additions then Reveal show 2",
      },
      {
        name: "Saved search",
        action: "Debounce a persistent text field",
        file: "Example02.jsx",
        steps: ["useLocalStorage", "useDebounce"],
        result: "The query survives a reload and the result trails edits",
      },
      {
        name: "Adaptive data",
        action: "Combine viewport and fetch hooks",
        file: "Example03.jsx",
        steps: ["useWindowSize", "useFetch"],
        result:
          "The viewport width changes on resize while the catalog count stays at six",
      },
      {
        name: "Double counter",
        action: "Prove hook calls are independent",
        file: "Solution.jsx",
        steps: ["useCounter"],
        result: "Clicking the first button leaves the second count unchanged",
      },
    ],
  },
  {
    day: 18,
    folder: "18-react-router",
    title: "React Router",
    goal: "Connect nested views to URLs",
    terms: [
      [
        "BrowserRouter",
        "Connects the view tree to browser history and the address bar",
      ],
      ["Routes", "Matches Route patterns including a wildcard for a 404 page"],
      [
        "NavLink",
        "Provides active state for navigation while Link changes location without a reload",
      ],
      [
        "useParams",
        "Reads dynamic path segments while useSearchParams manages query values",
      ],
      [
        "Outlet",
        "Renders the matched child inside a layout or a protected route after a guard",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Relative links can resolve against the wrong parent. Check the matched route before calling useNavigate.",
    task: "Build a nested catalog with searchable links and a missing item view",
    demos: [
      {
        name: "Path",
        action: "Read the lesson ID from the parent route",
        file: "Example01.jsx",
        steps: ["useParams"],
        result: "The current route reports lesson 18",
      },
      {
        name: "Query",
        action: "Store the current filter in the URL",
        file: "Example02.jsx",
        steps: ["useSearchParams"],
        result: "Clicking adds topic=links to the query",
      },
      {
        name: "Nested routes",
        action: "Follow a child link while retaining the layout",
        file: "Example03.jsx",
        steps: ["useParams"],
        result: "Item opens ID 42 while Back restores Catalog",
      },
      {
        name: "Redirect",
        action: "Navigate to the dashboard programmatically",
        file: "Solution.jsx",
        steps: ["useNavigate"],
        result: "The button opens the course dashboard",
      },
    ],
  },
  {
    day: 19,
    folder: "19-api-integration",
    title: "API integration",
    goal: "Load remote data with recovery",
    terms: [
      [
        "REST",
        "Models resources with URLs and uses GET to read, POST to create, PATCH to edit and DELETE to remove",
      ],
      [
        "JSON",
        "Encodes data as text that response.json() parses asynchronously",
      ],
      [
        "Fetch",
        "Resolves on HTTP failures so check response.ok before reading data",
      ],
      [
        "Axios",
        "Exposes parsed response.data and rejects unsuccessful statuses by default",
      ],
      [
        "AbortController",
        "Signals cancellation to requests when inputs change or the view closes",
      ],
    ],
    group: "Intermediate React",
    mistake:
      "Old responses can overwrite new results. Abort on cleanup and ignore stale replies.",
    task: "Fetch users with a loading indicator and local fallback using a public VITE_ environment variable",
    demos: [
      {
        name: "Fetch local",
        action: "Load a JSON array with cancellation",
        file: "Example01.jsx",
        steps: ["useFetch"],
        result: "The first product is Field notes",
      },
      {
        name: "Axios",
        action: "Load products on demand and handle errors",
        file: "Example02.jsx",
        steps: ["useState", "map"],
        result: "Ready changes to a list of six names",
      },
      {
        name: "Public posts",
        action: "Request a post with a timeout and offline example",
        file: "Example03.jsx",
        steps: ["useState", "useEffect", "setTimeout", "fetch"],
        result: "A post title replaces Loading or the offline sample appears",
      },
      {
        name: "Missing resource",
        action: "Inspect an HTTP error or invalid JSON",
        file: "Solution.jsx",
        steps: ["useFetch"],
        result: "A failed lookup reports an HTTP or JSON parsing error",
      },
    ],
  },
  {
    day: 20,
    folder: "20-crud-operations",
    title: "Student management",
    goal: "Maintain a validated student roster",
    terms: [
      [
        "Create",
        "Validates input and allocates a fresh identifier before insertion",
      ],
      [
        "Read",
        "Derives matching rows from the full collection using search and filters",
      ],
      [
        "Update",
        "Replaces the matching record while preserving its identifier",
      ],
      ["Delete", "Removes the selected ID and clears obsolete edit state"],
      [
        "Mock service",
        "Simulates operations locally without production durability or shared database guarantees",
      ],
    ],
    group: "Intermediate React",
    mistake: "Editing by filtered index changes the wrong student. Track IDs.",
    task: "Add enrollment counts and duplicate protection to the roster",
    demos: [
      {
        name: "Read students",
        action: "Display mock records by ID",
        file: "Example01.jsx",
        steps: ["map"],
        result: "Ravi appears once",
      },
      {
        name: "Validate",
        action: "Require a two-letter name",
        file: "Example02.jsx",
        steps: ["useState"],
        result: "A one-letter name produces Too short",
      },
      {
        name: "Student manager",
        action: "Create, filter, edit and delete local students",
        file: "Example03.jsx",
        steps: ["useState", "map", "filter"],
        result:
          "Adding Jo to B makes Jo visible under B and editing preserves the row ID",
      },
      {
        name: "Count groups",
        action: "Count students matching a chosen group",
        file: "Solution.jsx",
        steps: ["useState", "filter"],
        result: "Switching from A to B changes the count from 1 to 2",
      },
    ],
  },
  {
    day: 21,
    folder: "21-local-storage",
    title: "Browser storage",
    goal: "Persist a preference across reloads",
    terms: [
      [
        "localStorage",
        "Keeps origin-specific strings across browser sessions until cleared",
      ],
      [
        "sessionStorage",
        "Scopes strings to a tab session and survives reloads",
      ],
      [
        "JSON.stringify",
        "Encodes serializable values into text before writing",
      ],
      [
        "JSON.parse",
        "Reconstructs values from valid JSON and throws for malformed text",
      ],
      ["Quota", "Limits stored data and can cause a write to throw"],
    ],
    group: "Advanced React",
    mistake:
      "Storage can be blocked or edited. Catch failures and keep secrets out.",
    task: "Save a draft and offer a clear action",
    demos: [
      {
        name: "Serialize",
        action: "Round-trip a record through JSON",
        file: "Example01.jsx",
        steps: ["JSON.stringify", "JSON.parse"],
        result: "The restored level equals 3",
      },
      {
        name: "Tab draft",
        action: "Write a tab-specific message",
        file: "Example02.jsx",
        steps: ["useState"],
        result: "A successful write reports Saved",
      },
      {
        name: "Persistent notes",
        action: "Restore saved text on mount",
        file: "Example03.jsx",
        steps: ["useLocalStorage"],
        result: "The note reappears on reload when storage is available",
      },
      {
        name: "Clear draft",
        action: "Persist or clear a draft",
        file: "Solution.jsx",
        steps: ["useLocalStorage"],
        result: "Clear restores an empty field even after remount",
      },
    ],
  },
  {
    day: 22,
    folder: "22-redux-toolkit",
    title: "Redux Toolkit",
    goal: "Share a cart between distant views",
    terms: [
      [
        "configureStore",
        "Combines reducers and enables middleware and Redux DevTools for inspecting actions",
      ],
      ["Provider", "Exposes a store to nested React Redux hooks"],
      [
        "createSlice",
        "Generates action creators and a reducer using Immer for draft updates",
      ],
      [
        "useSelector",
        "Subscribes to selected state while useDispatch returns the action dispatcher",
      ],
      [
        "createAsyncThunk",
        "Produces pending, fulfilled and rejected actions for asynchronous work",
      ],
    ],
    group: "Advanced React",
    mistake:
      "Selecting the whole store triggers unrelated renders. Select only needed fields.",
    task: "Create a cart slice with quantity controls and asynchronous inventory",
    demos: [
      {
        name: "Slice",
        action: "Run a generated reducer with its own action",
        file: "Example01.jsx",
        steps: ["createSlice"],
        result: "The generated hit action produces 1",
      },
      {
        name: "Connected counter",
        action: "Dispatch to a store inside a provider",
        file: "Example02.jsx",
        steps: [
          "createSlice",
          "configureStore",
          "useDispatch",
          "useSelector",
          "dispatch",
        ],
        result: "Every click increases the cart count",
      },
      {
        name: "Async inventory",
        action: "Track thunk lifecycle in extraReducers",
        file: "Example03.jsx",
        steps: [
          "createSlice",
          "configureStore",
          "useDispatch",
          "useSelector",
          "dispatch",
        ],
        result: "Loading resolves to 6 products or Failed",
      },
      {
        name: "Draft update",
        action: "Append an item using Immer syntax",
        file: "Solution.jsx",
        steps: ["createSlice"],
        result: "The new array contains Book",
      },
    ],
  },
  {
    day: 23,
    folder: "23-performance",
    title: "Performance and modern React",
    goal: "Measure and prioritize expensive renders",
    terms: [
      [
        "React.memo",
        "Can skip child renders with unchanged props while useCallback caches a function identity",
      ],
      [
        "useMemo",
        "Caches a calculation until dependencies change and should follow measurement with React DevTools Profiler",
      ],
      [
        "lazy",
        "Defers module loading for code splitting while Suspense displays a pending fallback",
      ],
      [
        "useTransition",
        "Marks updates as interruptible while useDeferredValue lets expensive output lag behind input",
      ],
      [
        "useActionState",
        "Tracks action results and pending state while useOptimistic previews changes and use reads a resource such as a cached promise or context",
      ],
    ],
    group: "Advanced React",
    mistake: "Memoizing cheap work adds overhead. Profile before and after.",
    task: "Compare a large filtered list with deferred rendering",
    demos: [
      {
        name: "Cached list",
        action: "Defer filtering until urgent typing is painted",
        file: "Example01.jsx",
        steps: ["useState", "useDeferredValue", "useMemo", "filter"],
        result: "An empty query matches 5000 items",
      },
      {
        name: "Stable callback",
        action: "Keep a memoized child callback stable",
        file: "Example02.jsx",
        steps: ["memo", "useState", "useCallback"],
        result: "Each click increments the parent counter",
      },
      {
        name: "Optimistic action",
        action: "Preview a vote while a form action settles",
        file: "Example03.jsx",
        steps: ["useActionState", "setTimeout", "useOptimistic"],
        result:
          "A vote appears immediately while Saving is visible then remains committed",
      },
      {
        name: "Split view",
        action: "Load another component on a transition",
        file: "Solution.jsx",
        steps: ["lazy", "useState", "useTransition"],
        result: "Open loads the filtering panel on demand",
      },
    ],
  },
  {
    day: 24,
    folder: "24-error-handling",
    title: "Error handling and debugging",
    goal: "Recover from a failed view",
    terms: [
      [
        "try/catch",
        "Handles synchronous throws or awaited failures inside its block",
      ],
      [
        "Error boundary",
        "Shows fallback UI after a descendant throws during render",
      ],
      [
        "Network panel",
        "Displays response status and timing for failed API requests",
      ],
      [
        "React DevTools",
        "Inspects the component hierarchy with current props and state",
      ],
      ["ESLint", "Flags static mistakes before the browser executes a module"],
    ],
    group: "Advanced React",
    mistake:
      "Boundaries miss event handler errors. Catch failures inside handlers.",
    task: "Build a retry panel and inspect its failure in browser developer tools",
    demos: [
      {
        name: "Parse failure",
        action: "Catch malformed JSON at the point of use",
        file: "Example01.jsx",
        steps: ["useState", "JSON.parse"],
        result: "Invalid JSON triggers native validation",
      },
      {
        name: "API failure",
        action: "Report a missing endpoint",
        file: "Example02.jsx",
        steps: ["useFetch"],
        result: "The missing file yields a visible error status",
      },
      {
        name: "Render boundary",
        action: "Trigger a child failure and retry with a fresh tree",
        file: "Example03.jsx",
        steps: ["useState"],
        result:
          "Trigger failure replaces the child with Retry which restores the child",
      },
      {
        name: "Safe parser",
        action: "Show actionable feedback below an input",
        file: "Solution.jsx",
        steps: ["useState", "JSON.parse"],
        result: "An unmatched brace yields a hint and valid JSON reports Valid",
      },
    ],
  },
  {
    day: 25,
    folder: "25-authentication",
    title: "Demo authentication",
    goal: "Separate a mock session from access checks",
    terms: [
      [
        "Authentication",
        "Establishes identity through a trusted service in production",
      ],
      [
        "Authorization",
        "Checks permission on the server for each protected resource",
      ],
      [
        "JWT",
        "Carries claims whose signature, expiry, issuer and audience need verification and whose payload can be readable",
      ],
      [
        "Session cookie",
        "Can carry a session identifier with HttpOnly, Secure and appropriate SameSite settings alongside CSRF protection",
      ],
      [
        "Protected route",
        "Directs visitors to login for convenience while the API enforces access",
      ],
    ],
    group: "Advanced React",
    mistake:
      "Client context can be modified. Never rely on mock login for security and invalidate real sessions on logout.",
    task: "Create a demo profile with a login form, context and logout",
    demos: [
      {
        name: "Identity",
        action: "Toggle an in-memory demo session",
        file: "Example01.jsx",
        steps: ["useState"],
        result: "Signing in swaps the action to Sign out",
      },
      {
        name: "Permissions",
        action: "Display an editor action only for a simulated role",
        file: "Example02.jsx",
        steps: ["useState"],
        result: "The simulated editor sees Editor tools",
      },
      {
        name: "Profile guard",
        action: "Protect a nested demo view using session context",
        file: "Example03.jsx",
        steps: ["createContext", "useContext", "useState"],
        result:
          "Entering an alias shows a greeting and logout restores the guard",
      },
      {
        name: "Demo logout",
        action: "Clear a sample display identity",
        file: "Solution.jsx",
        steps: ["useState"],
        result: "Logout removes the display name",
      },
    ],
  },
  {
    day: 26,
    folder: "26-testing",
    title: "Testing React",
    goal: "Verify observable user behavior",
    terms: [
      ["Unit test", "Checks an isolated function with known inputs"],
      [
        "Component test",
        "Renders a view with React Testing Library and checks accessible output",
      ],
      [
        "Integration test",
        "Exercises connected features such as form submission and result rendering",
      ],
      [
        "userEvent",
        "Simulates user interactions asynchronously including focus and typing",
      ],
      [
        "Vitest",
        "Runs tests with expect assertions and vi mocks for controlled API responses",
      ],
    ],
    group: "Advanced React",
    mistake:
      "Missing await can race the UI. Await interactions and use findByRole for delayed elements.",
    task: "Test a counter and a failed request with deterministic mocks",
    demos: [
      {
        name: "Unit contract",
        action: "Compare a pure sum to the expected value",
        file: "Example01.jsx",
        steps: [],
        result: "The sum contract prints Pass",
      },
      {
        name: "User event",
        action: "Observe the accessible button label after clicking",
        file: "Example02.jsx",
        steps: ["useState"],
        result: "The button reads Score 1 after one click",
      },
      {
        name: "Injected API",
        action: "Substitute a controlled response for a real request",
        file: "Example03.jsx",
        steps: ["useState"],
        result: "Load displays Mock result",
      },
      {
        name: "Form behavior",
        action: "Enable submission only after typing",
        file: "Solution.jsx",
        steps: ["useState"],
        result: "Whitespace leaves Clear disabled and real text enables it",
      },
    ],
  },
  {
    day: 27,
    folder: "27-typescript",
    title: "TypeScript with React",
    goal: "Check component contracts before runtime",
    terms: [
      ["TSX", "Allows JSX markup alongside TypeScript annotations"],
      [
        "interface",
        "Describes an object shape such as props with string and number fields",
      ],
      ["Type alias", "Names a type such as a union of allowed statuses"],
      [
        "ChangeEvent",
        "Types a change handler for a specific element such as HTMLInputElement",
      ],
      [
        "Generic parameter",
        "Connects a reusable list item type with its render callback and can constrain useState values",
      ],
    ],
    group: "Advanced React",
    mistake:
      "Types disappear at runtime. Validate external data before trusting it.",
    task: "Build a typed selectable list with nullable selection",
    demos: [
      {
        name: "Typed props",
        action: "Supply a checked string to a TSX child",
        file: "Example01.jsx",
        steps: [],
        result: "The badge reads Learner",
      },
      {
        name: "Typed input",
        action: "Update a string through a typed event",
        file: "Example02.jsx",
        steps: [],
        result: "Typing cat shows 3 characters",
      },
      {
        name: "Generic list",
        action: "Infer a row type from its items",
        file: "Example03.jsx",
        steps: [],
        result: "The list contains lowercase a and b",
      },
      {
        name: "Typed selection",
        action: "Store a nullable choice",
        file: "Solution.jsx",
        steps: [],
        result: "Select cycles between Basic and Pro",
      },
    ],
  },
  {
    day: 28,
    folder: "28-mini-projects",
    title: "Mini projects",
    goal: "Combine hooks in independent apps",
    terms: [
      [
        "Derived total",
        "Computes expenses from entries to prevent stale duplicate state",
      ],
      ["Interval cleanup", "Stops a digital clock when its view closes"],
      [
        "Controlled query",
        "Drives visible products from the current search input",
      ],
      [
        "Stable identifier",
        "Keeps notes and tasks associated with the correct edit controls",
      ],
      [
        "Mock fallback",
        "Provides clearly labeled weather data when a request fails",
      ],
    ],
    group: "Practical projects",
    mistake:
      "String addition concatenates amounts. Convert and validate numbers before summing.",
    task: "Extend two gallery projects with persistence and empty states",
    demos: [
      {
        name: "Counter app",
        action: "Change the total in either direction",
        file: "Example01.jsx",
        steps: [],
        result: "Two additions and one subtraction leave 1",
      },
      {
        name: "Task list",
        action: "Add and complete a task",
        file: "Example02.jsx",
        steps: [],
        result: "Completed tasks display a strike-through",
      },
      {
        name: "Expense tracker",
        action: "Record purchases and calculate the sum",
        file: "Example03.jsx",
        steps: [],
        result: "Adding 2.50 and 1.25 gives $3.75",
      },
      {
        name: "Product finder",
        action: "Filter the catalog as you type",
        file: "Solution.jsx",
        steps: [],
        result: "Typing tote leaves Market tote",
      },
    ],
  },
  {
    day: 29,
    folder: "29-final-project",
    title: "Commerce capstone",
    goal: "Deliver a responsive storefront",
    terms: [
      [
        "Catalog",
        "Keeps source products separate from sorted and filtered views",
      ],
      ["Cart slice", "Tracks quantities by product ID across screens"],
      ["Wishlist", "Stores unique saved IDs independently of purchases"],
      [
        "Mock checkout",
        "Summarizes a simulated order without collecting real payment details",
      ],
      ["Persistence", "Restores non-sensitive cart data across refreshes"],
    ],
    group: "Practical projects",
    mistake:
      "Sorting shared data in place changes other screens. Sort a filtered copy.",
    task: "Add a stock limit and verify cart restoration and checkout",
    demos: [
      {
        name: "Categories",
        action: "Select a department",
        file: "Example01.jsx",
        steps: ["useState"],
        result: "Choosing Books changes the caption",
      },
      {
        name: "Order subtotal",
        action: "Multiply line quantities before summing",
        file: "Example02.jsx",
        steps: ["reduce"],
        result: "Two $15 items and one $10 item total $40",
      },
      {
        name: "Studio Store",
        action:
          "Browse products, register a demo alias and place a simulated order",
        file: "Example03.jsx",
        steps: [],
        result: "Checkout clears purchased items while the wishlist survives",
      },
      {
        name: "Stock cap",
        action: "Disable a purchase at the limit",
        file: "Solution.jsx",
        steps: ["useState"],
        result: "The button disables at three",
      },
    ],
  },
  {
    day: 30,
    folder: "30-deployment",
    title: "Deployment",
    goal: "Prepare a static production release",
    terms: [
      [
        "Development server",
        "Provides hot updates for local editing while production serves optimized assets",
      ],
      [
        "Vite build",
        "Outputs static files to dist using build-time public VITE_ values",
      ],
      ["Git", "Tracks local commits that can be pushed to a GitHub remote"],
      [
        "Static host",
        "Runs npm run build and publishes dist on Vercel or Netlify",
      ],
      [
        "SPA rewrite",
        "Serves index.html for unmatched navigation paths so BrowserRouter can resolve deep links",
      ],
    ],
    group: "Practical projects",
    mistake:
      "A refresh 404 often means a missing host rewrite. Test direct lesson URLs after deployment.",
    task: "Preview dist, inspect network errors and prepare a GitHub release checklist",
    demos: [
      {
        name: "Build flag",
        action: "Distinguish a production preview from development",
        file: "Example01.jsx",
        steps: [],
        result: "The optimized build reads Production",
      },
      {
        name: "Base path",
        action: "Resolve the catalog for the current origin",
        file: "Example02.jsx",
        steps: [],
        result: "The URL ends with /catalog.json",
      },
      {
        name: "Release probe",
        action: "Check whether a deployed asset parses as JSON",
        file: "Example03.jsx",
        steps: ["useFetch"],
        result: "The probe shows Catalog OK when the server delivers JSON",
      },
      {
        name: "Deep link",
        action: "Open a lesson in a new document to test rewrites",
        file: "Solution.jsx",
        steps: [],
        result: "A fresh document opens lesson one without a 404",
      },
    ],
  },
];
