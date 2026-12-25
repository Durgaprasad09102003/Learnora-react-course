# Interview practice

### 1. How does Development server work?

Provides hot updates for local editing while production serves optimized assets.

### 2. How does Vite build work?

Outputs static files to dist using build-time public VITE_ values.

### 3. How does Git work?

Tracks local commits that can be pushed to a GitHub remote.

### 4. How does Static host work?

Runs npm run build and publishes dist on Vercel or Netlify.

### 5. How does SPA rewrite work?

Serves index.html for unmatched navigation paths so BrowserRouter can resolve deep links.

### 6. What would you check if the demo behaved unexpectedly?

A refresh 404 often means a missing host rewrite. Test direct lesson URLs after deployment. Compare against this outcome. The probe shows Catalog OK when the server delivers JSON.
