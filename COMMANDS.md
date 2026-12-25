# Command reference

Run one command at a time. For a downloaded course use npm ci then npm run dev. The setup recipes below explain how to recreate tooling. Named installs write node_modules, package.json and package-lock.json. The -D flag records development tools in devDependencies. Runtime packages are bundled as needed. Version checks and inspection commands leave source unchanged.

## Installation troubleshooting

- Command missing or EBADENGINE — install a compatible Node version, reopen the terminal and verify PATH. In PowerShell use npm.cmd if npm.ps1 is blocked.
- ENOENT — open the project root containing package.json.
- ERESOLVE — use the pinned TypeScript and ESLint versions or restore the supplied lock. Check peer ranges before upgrading.
- Network or permission failure — check registry connectivity and use a writable working directory. Close file locks and retry.
- Git remote rejected — confirm repository access and inspect remote history before pushing.

```bash
node -v
```

Check the Node runtime before setup. This project was tested with Node 22.20.0.

```bash
npm -v
```

Check the package manager on PATH. The course was installed with npm 11.6.1.

```bash
npm create vite@latest
```

Start the interactive scaffolder in a parent directory for a new project only. Choose React and JavaScript.

```bash
npm create vite@latest learnora-react-course --yes -- --template react --no-interactive --no-install
```

Reproduce the original scaffold in an empty parent. Writes HTML, public, src, package.json and Vite configuration. Skip this for an existing copy.

```bash
cd learnora-react-course
```

Enter the folder containing package.json before running the rest.

```bash
npm install
```

Resolve the manifest, populate node_modules and create or reconcile package-lock.json. Run after cloning or changing dependencies.

```bash
npm ci
```

Restore exact locked versions on a clean machine or in CI. Replaces node_modules and fails if the manifest and lock disagree.

```bash
npm run dev
```

Start Vite with hot updates. Open the printed address. Stop with Ctrl+C.

```bash
npm run build
```

Bundle optimized production files in dist. Fix unresolved imports and check filename case on Linux.

```bash
npm run preview
```

Serve dist locally after building. Rebuild after edits.

```bash
npm run lint
```

Run ESLint over the source including hook usage.

```bash
npm test
```

Execute all Vitest tests once with jsdom and report failures.

```bash
npm test -- --watch
```

Keep tests running while editing. Press q to stop.

```bash
npm run typecheck
```

Ask TypeScript to check TSX without emitting JavaScript.

```bash
npm install react@latest react-dom@latest
```

Install the stable React UI library and matching DOM renderer in a freshly scaffolded project.

```bash
npm install react-router-dom
```

Connect navigation, nested routes and URL hooks.

```bash
npm install axios
```

Add the HTTP client for day 19. The built-in Fetch API needs no package.

```bash
npm install lucide-react
```

Supply SVG icons for navigation, actions and the roadmap.

```bash
npm install @reduxjs/toolkit react-redux
```

Provide store configuration, slices, async thunks and React bindings.

```bash
npm install react-hook-form
```

Register inputs and run validation in the forms lesson.

```bash
npm install react-markdown
```

Render imported Markdown as React elements.

```bash
npm install prismjs
```

Highlight JSX, TSX and shell snippets.

```bash
npm install -D vite @vitejs/plugin-react
```

Install the build tool and JSX refresh integration supplied by the scaffold.

```bash
npm install -D vitest jsdom
```

Add the test runner and simulated browser environment.

```bash
npm install -D @testing-library/react
```

Render React trees and query accessible DOM output in tests.

```bash
npm install -D @testing-library/jest-dom
```

Add assertions such as toBeVisible through the Vitest entry.

```bash
npm install -D @testing-library/user-event
```

Simulate realistic typing and clicking in asynchronous tests.

```bash
npm install -D typescript @types/react @types/react-dom
```

Install a compiler and React declarations in a new compatible project. Use the pinned compiler below here because the parser rejects TS 7.

```bash
npm install -D eslint@9 @eslint/js@9 globals eslint-plugin-react-hooks eslint-plugin-react typescript-eslint typescript@5.9
```

Use compatible lint rules, browser globals, hook checks, JSX variable detection and TS parsing. The compiler is pinned for parser compatibility.

```bash
npm install -D prettier
```

Add the formatter for readable source.

```bash
npx prettier --write src
```

Format lesson and application source. Review changes before committing.

```bash
npm uninstall package-name
```

Replace the example name with an unused dependency to remove its installation and manifest and lock entries.

```bash
npm list
```

Inspect installed direct dependencies and missing peers.

```bash
npm outdated
```

Check registry versions before planning upgrades. A nonzero status can simply mean updates exist.

```bash
git init
```

Create local repository metadata in a new folder.

```bash
git status
```

Inspect changes and staged files.

```bash
git add .
```

Stage changes under this directory after checking ignored files and credentials.

```bash
git commit -m "Initial commit"
```

Record the staged snapshot in local history. Configure user.name and user.email first if prompted.

```bash
git branch -M main
```

Rename the current branch to main in a fresh repository. Check existing branches before forcing a rename.

```bash
git remote add origin REPOSITORY_URL
```

Replace the placeholder with your empty GitHub repository address. Use git remote -v to check existing remotes.

```bash
git push -u origin main
```

Publish commits and record the upstream branch after verifying access and the destination.

```bash
npm install -D playwright-core
node verify.mjs
```

Optional automation checks the production build with locally installed Chrome on desktop and mobile widths. Run after building. Port 4187 must be available.
