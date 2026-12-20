# Parks' Court

Parks Jones' Morning Sports HQ — a dark-mode daily sports dashboard for Heat, Giannis, NBA, college football, NFL, and Carolina Hurricanes.

Live site: [https://parkerlcjones83.github.io/parks-court/](https://parkerlcjones83.github.io/parks-court/) — Parks' Court updates daily at 5:50 AM ET.

## Daily update

Edit **one file**:

`src/data/dashboardData.ts`

That file holds every score, standing, injury, schedule, and recap link. UI components read from it and should not need daily changes.

## Local dev

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite is configured with `base: "/parks-court/"` so assets load on GitHub Pages.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the `dist` folder with GitHub Pages.
