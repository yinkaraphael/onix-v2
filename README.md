# Onix Data Centres — Website Redesign (Private Preview)

Updated front-end build for **Onix Data Centres**, distinguishing the Uptime Institute Tier IV Constructed Facility in Accra (`Onix Accra #1, Phase 1`) from carrier-neutral colocation at the 2Africa cable landing station in Dakar.

## Local Preview Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (http://localhost:3000)
npm run dev

# 3. Typecheck / lint
npm run lint

# 4. Run route unit tests
node --test src/utils/*.test.ts

# 5. Build & preview production bundle
npm run build
npm run preview
```

## GitHub Pages Deployment Notes

- In **Repository Settings → Pages → Build and deployment → Source**, choose **GitHub Actions** (do not choose **Deploy from a branch / root**, as serving the unbuilt root `index.html` references `/src/main.tsx` and produces a blank screen).
- `.github/workflows/deploy.yml` automatically deploys the built `dist/` bundle to GitHub Pages whenever changes are pushed to `main` (or `master`), and also supports manual re-runs via `workflow_dispatch` from the Actions tab.
- `vite.config.ts` and `public/404.html` automatically align Vite's `base` path (`steps.pages.outputs.base_path` in CI, `GITHUB_REPOSITORY`, or relative `./` with deferred SPA URL restoration) so direct loads and refreshes on nested routes such as `/fr/senegal` or `/the-facility` work cleanly under `<user>.github.io/<repo>/` as well as root/custom domains.
