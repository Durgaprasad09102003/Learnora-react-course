# Environment setup

**Prerequisites** — Complete day 1 and run the development server.

## Objective

Trace a module from disk to screen. Think of a kitchen with a recipe and locked ingredient list. Node.js helps you do this. Runs development tools outside the browser while npm installs packages.

## How it works

- **Node.js** — Runs development tools outside the browser while npm installs packages.
- **package.json** — Lists scripts and dependency ranges while package-lock.json pins the resolved tree.
- **node_modules** — Contains installed packages that VS Code can resolve for imports.
- **Vite** — Serves modules during development and bundles src for production while public files copy unchanged.
- **main.jsx** — Imports the default export from App.jsx and mounts it into the HTML root.

## Syntax and execution

```
import App from './App.jsx'
```

1. Open index.html and locate the root element and module script. The browser requests main.jsx from Vite.
2. Follow the import to the default export in App.jsx. Named exports instead use braces around their names.
3. Change a label in VS Code and save. Vite refreshes the affected module. Restart the server after editing environment settings.

## Code walkthrough

### 1. Entry point

Read the HTML root identifier. The mount target reads #root. Find the returned JSX and identify which values determine its output.

### 2. Build mode

Read the Vite mode embedded during compilation. Development shows development and preview normally shows production. Find the returned JSX and identify which values determine its output.

### 3. Module loader

Click to import React and inspect its version. Clicking reveals the installed React version. Trace `useState`. Find the returned JSX and identify which values determine its output.

### 4. Asset URL

Resolve a public file against the Vite base path. The link opens the six-item JSON catalog. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

Running npm outside the project misses the manifest. Check the VS Code terminal path.

## Recap

Trace a module from disk to screen. Explain why node_modules matters in this example and demonstrate the result without looking at the solution.
