# eminwux website

The source for Emiliano Spinella's personal website, built with Astro, React, and Tailwind CSS.

## Development

The frontend requires Node.js 20 or later.

```bash
cd frontend
corepack enable
yarn install --frozen-lockfile
yarn start
```

The development server is available at <http://localhost:3000>.

To create a production build locally:

```bash
cd frontend
yarn build
```

The production build generates static pages, the sitemap, and the Pagefind
search index in `frontend/dist`. Run `yarn preview` from `frontend` to serve it locally.

## Cross-browser checks and GitHub Pages

[Cross-browser tests](.github/workflows/cross-browser-tests.yml) runs on every
pull request to `main` and push to `main`. It builds the production site and
Pagefind index once, runs the static-output suite, then tests that same artifact
in five Playwright projects.

| Check | Configuration |
| --- | --- |
| Playwright (chromium-desktop) | Chromium desktop |
| Playwright (firefox-desktop) | Firefox desktop |
| Playwright (webkit-desktop) | Playwright WebKit desktop |
| Playwright (webkit-iphone) | Playwright WebKit with the iPhone 13 device profile |
| Playwright (chromium-android) | Chromium with the Pixel 7 device profile |

The build job appears as **Production build and static tests**. Require
**Cross-browser regression gate** in branch protection for `main`. It passes
only when the build, static suite and all five matrix jobs pass. Failing browser
jobs upload their Playwright reports, screenshots and traces.

Successful pushes to `main` pass the tested artifact to the reusable
[GitHub Pages workflow](.github/workflows/deploy-pages.yml). To deploy manually,
run **Cross-browser tests** on `main` and select **Deploy the tested build if
running on main**. The Pages source must be set to **GitHub Actions**, with
`eminwux.com` configured as the custom domain.

Run the production checks locally from `frontend`.

```bash
yarn install --frozen-lockfile
yarn playwright install --with-deps chromium firefox webkit
yarn build
yarn test
yarn test:browser
```

The build targets Safari and iOS Safari 15.4 and later alongside evergreen
Chromium and Firefox. Playwright WebKit checks the rendering engine, and the
iPhone profile sets mobile device parameters. Native Safari verification
requires Safari on macOS and on an iPhone or an iOS Simulator.
