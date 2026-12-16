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
| `url` | No canonical URLs and no sitemap. `robots.txt` does not mention one. |
| `appStoreId` | Buttons say “See how it works”. The status line says “Coming soon to the App Store”. |
| `supportEmail` | Support, privacy, and terms say “Contact details will be available at launch.” |
| `legalCompanyName`, `legalEffectiveDate` | Privacy and terms show a draft notice and are `noindex`. |
| `supportDataRetention` | The privacy page stays a draft and `noindex`. When set, the text is shown as written. |

When `appStoreId` is digits only, calls to action go to `https://apps.apple.com/app/id<ID>` and the page adds Apple’s Smart App Banner.

Apple’s official badge is not drawn here. When the ID is set, put the badge file at `public/app-store-badge.svg`. The slot is marked in `src/components/StoreCta.astro`.

`npm run og` redraws `public/og.png` and `public/apple-touch-icon.png`. It needs the OFL font files `scripts/fonts/Fraunces.ttf` and `scripts/fonts/SourceSans3.ttf` (not committed).

## Replace the mock screens

The product pictures are HTML, not screenshots. Swap them for real images inside the device frames:

- `src/components/screens/PlanScreen.astro`
- `src/components/screens/GroceryScreen.astro`
- `src/components/screens/CookScreen.astro`
- `src/components/screens/IpadPlan.astro`

`src/components/Device.astro` is the frame. The hero demo is separate: `src/components/WeekDemo.astro`, with the dinners and grocery math in `src/data/week.ts`.

Icons are from [Lucide](https://lucide.dev) (ISC), inlined at build time. Fraunces and Source Sans 3 are self-hosted (OFL).
