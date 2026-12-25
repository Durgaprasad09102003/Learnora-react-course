# Deployment

**Prerequisites** — Complete day 29 and run the development server.

## Objective

Prepare a static production release. Think of a dress rehearsal before opening night. Development server helps you do this. Provides hot updates for local editing while production serves optimized assets.

## How it works

- **Development server** — Provides hot updates for local editing while production serves optimized assets.
- **Vite build** — Outputs static files to dist using build-time public VITE_ values.
- **Git** — Tracks local commits that can be pushed to a GitHub remote.
- **Static host** — Runs npm run build and publishes dist on Vercel or Netlify.
- **SPA rewrite** — Serves index.html for unmatched navigation paths so BrowserRouter can resolve deep links.

## Syntax and execution

```
npm run build
```

1. Use npm run dev while editing. Set public VITE_ values before building because the bundle captures them at build time.
2. Commit reviewed files with Git and push to GitHub. Import the repository in Vercel or Netlify, build with npm run build and select dist.
3. Preview locally then check a direct lesson URL on the host. Netlify reads public/_redirects and Vercel uses vercel.json. For a blank screen inspect failed assets and the site base path.

## Code walkthrough

### 1. Build flag

Distinguish a production preview from development. The optimized build reads Production. Find the returned JSX and identify which values determine its output.

### 2. Base path

Resolve the catalog for the current origin. The URL ends with /catalog.json. Find the returned JSX and identify which values determine its output.

### 3. Release probe

Check whether a deployed asset parses as JSON. The probe shows Catalog OK when the server delivers JSON. Trace `useFetch`. Find the returned JSX and identify which values determine its output.

### 4. Deep link

Open a lesson in a new document to test rewrites. A fresh document opens lesson one without a 404. Find the returned JSX and identify which values determine its output.

## Common mistake and best practice

A refresh 404 often means a missing host rewrite. Test direct lesson URLs after deployment.

## Recap

Prepare a static production release. Explain why Git matters in this example and demonstrate the result without looking at the solution.
