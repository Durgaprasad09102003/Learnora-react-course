# Learnora — React.js Masterclass

Learn React through 30 two-hour sessions. Read each lesson, inspect the working source, solve a task and build a small store. The course runs locally without an account, backend or API key.

## Start

Use Node 22.20.0 and npm 11.6.1 or a compatible toolchain, a modern browser and VS Code. Basic HTML, CSS and JavaScript help.

```sh
cd learnora-react-course
npm ci
npm run dev
```

Open the local URL printed by Vite. Choose Course, search for a topic or resume the first unfinished day. Examples show running components and expandable raw source. Use Practice to compare your own implementation with Solution.jsx. Mark completed to persist progress in this browser. Projects opens the gallery. Day 29 → Examples → Studio Store opens the capstone. Resources includes the syllabus and teaching plan.

## Repository map

- public — mock catalog and Netlify redirect
- src/main.jsx and App.jsx — application mount and browser routes
- src/components, layouts, pages, styles and index.css — course interface
- src/context, hooks, services, store and data — preferences, shared hooks, source loading, Redux and syllabus
- src/course/01-introduction through 30-deployment — each day has index.jsx, Theory.md, Commands.md, three examples, Exercise.jsx, Solution.jsx, Assignment.md, InterviewQuestions.md and styles.css
- 26-testing — component tests. 27-typescript — Typed.tsx. 28-mini-projects — ten standalone folders. 29-final-project — Shop.jsx
- COURSE_GUIDE.md, INSTRUCTOR_GUIDE.md and COMMANDS.md — curriculum, teaching schedule and setup reference

## Verify and ship

```sh
npm run lint
npm test
npm run typecheck
npm run build
npm run preview
```

The compiler checks the TSX lesson. Preview serves dist locally. Push reviewed source to GitHub and import the repository on Netlify or Vercel. Select Vite, build with npm run build and publish dist at the domain root. Keep public/_redirects or vercel.json for history fallback. Refresh /lesson/27 directly and check that /catalog.json returns JSON. For another host rewrite unmatched routes to index.html after checking static files. Subdirectory hosting requires base path and routing changes.

Optional VITE_POST_URL in .env.local can override the post endpoint. It should return a JSON object with a title. Restart or rebuild after changes. Vite exposes these values to browsers. Keep secrets out. Day 19 and weather use public requests with labeled offline samples. The student list is in memory. Progress, notes, tasks, expenses and store data are browser-local. Restart remounts a demo and leaves saved data and module-level stores intact. Demo accounts provide no actual protection.

## Troubleshooting

Use npm.cmd on Windows if shell execution policy blocks npm.ps1. For dependency problems restore package-lock.json and run npm ci. For port conflicts use the printed URL. An empty preview usually calls for a fresh build and a browser console check. If a course update appears stale, check the selected port and storage origin. See COMMANDS.md for installation and Git instructions.