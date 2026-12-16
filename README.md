# MealPlanner website

Marketing and support site for MealPlanner. It is a static Astro site: no runtime analytics, cookies, or third-party requests.

## Run

```bash
npm install
npm run dev
```

The dev server prints a local address. `npm run build` writes the site to `dist/`. `npm run preview` serves that folder.

`npm run check` runs `astro check`. `npm run check:launch` fails until every empty value in `src/config/site.ts` is filled in, and it prints each one.

## Configure

Edit `src/config/site.ts`. Leave a value as `""` until it is decided.

| Field | While empty |
|---|---|
| `appStoreId` | The header and buttons say “Coming soon to the App Store”. The main button is “See how it works”. |
| `legalCompanyName`, `legalEffectiveDate` | Privacy and terms show a draft notice and are `noindex`. |
| `supportDataRetention` | The privacy page stays a draft and `noindex`. When set, the text is shown as written. |

When `appStoreId` is digits only, calls to action go to `https://apps.apple.com/app/id<ID>` and the page adds Apple’s Smart App Banner.

Apple’s official badge is not drawn here. When the ID is set, put the badge file at `public/app-store-badge.svg`. The slot is marked in `src/components/StoreCta.astro`.

`npm run og` redraws `public/og.png` and `public/apple-touch-icon.png` from `public/favicon.svg` and the site's illustrations.

## Deploy

`.github/workflows/deploy.yml` checks and builds every pull request. Each push to `main` is also published to GitHub Pages. To publish again without a change, open **Actions → Check and deploy → Run workflow**.

The site is published at `https://mealplanner.lixul.com`. Two settings in the repository, under **Settings → Pages**, control this:

- **Source** must be **GitHub Actions**.
- **Custom domain** sets the address. After changing it, run the workflow again. No code changes are needed. Keep **Enforce HTTPS** on.

The workflow passes the published address to the build as `SITE_URL`. Canonical URLs, the share image, the sitemap and every internal link follow from it. Write internal links with `path("/faq")` from `src/config/paths.ts`, so they also work without a custom domain, when Pages serves the site from a subfolder.

To build as Pages does:

```bash
SITE_URL=https://mealplanner.lixul.com npm run build
```

## Light and dark

The site follows the device until the header button is used. `src/scripts/theme.ts` saves a different choice in the browser, and `src/layouts/Base.astro` applies it before first paint. Both set `data-theme` on `<html>`.

## Design

- `src/styles/tokens.css` has the app's colours, light and dark, and the spacing and radius values. The other files in `src/styles/` cover the shared parts, the app screens, Home and the reading pages.
- `src/illustrations/dishes.ts` draws every dish. Each is served as `/dishes/<id>.svg`; show one with `<Dish id="pasta" />`.
- `src/data/week.ts` has the sample dinners. Every grocery amount on the site is calculated from it, and the build fails if the totals change unexpectedly.

## Replace the mock screens

The product pictures are HTML, not screenshots. Swap them for real images inside the device frames:

- `src/components/screens/PlanScreen.astro`
- `src/components/screens/GroceryScreen.astro`
- `src/components/screens/CookScreen.astro`
- `src/components/screens/IpadPlan.astro`

`src/components/Device.astro` is the frame. Sizes inside it are in `em`, so changing its font size scales the whole screen. The hero demo is separate: `src/components/WeekDemo.astro` and `src/scripts/demo.ts`.

Recipe photos from the app are not used, because the rights to them are not confirmed.

Icons are from [Lucide](https://lucide.dev) (ISC), inlined at build time. Young Serif and Figtree are self-hosted (OFL).
