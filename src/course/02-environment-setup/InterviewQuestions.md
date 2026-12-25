# Interview practice

### 1. How does Node.js work?

Runs development tools outside the browser while npm installs packages.

### 2. How does package.json work?

Lists scripts and dependency ranges while package-lock.json pins the resolved tree.

### 3. How does node_modules work?

Contains installed packages that VS Code can resolve for imports.

### 4. How does Vite work?

Serves modules during development and bundles src for production while public files copy unchanged.

### 5. How does main.jsx work?

Imports the default export from App.jsx and mounts it into the HTML root.

### 6. What would you check if the demo behaved unexpectedly?

Running npm outside the project misses the manifest. Check the VS Code terminal path. Compare against this outcome. Clicking reveals the installed React version.
