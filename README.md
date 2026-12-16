# BrainBeePrep Learn

An independent learning-only edition of BrainBeePrep, with 28 interactive neuroscience modules:

- Chapter 1 — Brain Basics (6 modules)
- Chapter 2 - Senses & Perception (6 modules)
- Chapter 3 - Movement (5 modules)
- Chapter 5 — Thinking, Planning & Language (5 modules)
- Chapter 6 — The Developing Brain (6 modules)

Original lesson artwork, animations, interactions, and embedded knowledge checks are retained. There are no standalone practice questions, mock exams, progress dashboards, regional collection forms. Basic optional usage analytics are described below.

## Run locally

Use Node.js 20.9+ and pnpm 11.19.0.

```sh
pnpm install --frozen-lockfile
pnpm dev --port 3001
```

Open http://localhost:3001. For production: `pnpm build` then `pnpm start --port 3001`.

## Content and preservation

NeuroScope lesson runtime files were copied from the existing BrainBeePrep integration on December 7, 2026. Runtime HTML, CSS, JavaScript, and artwork are preserved byte-for-byte; SHA-256 hashes are recorded in `docs/lesson-runtime-sha256.json`. Presentation adapters retain white backgrounds and hide duplicate source branding. A same-origin iframe automatically sizes lessons to the main page and preserves interactive behavior.

Editable source archives, internal audits, credentials, environment files, and the original full website are not included. This repository does not grant a new license to supplied lesson content or artwork. Original source attributions and scientific qualifications remain in the lesson content.

See `docs/lesson-integration-sop.md` for future imports, with the learning-only scope taking precedence over original full-site progress instructions.

## Checks

```sh
pnpm typecheck
pnpm lint
pnpm build
```

## Public website

https://brainbeeprep.github.io/brainbeeprep-learn/

GitHub Pages builds and publishes this learning-only site through `.github/workflows/pages.yml` whenever `main` changes. The deployment exports static HTML with the repository path prefix; embedded lessons and artwork retain their original relative paths. Local development continues at the root path with `pnpm dev --port 3001`.

To reproduce the Pages build, set `GITHUB_PAGES=true` and run `pnpm build`. The publishable output is `out/`.


## Cookie-free usage analytics

Google Analytics has been removed. The optional GoatCounter adapter counts visits by page and navigation clicks, with no popup or browser tracking storage. The footer links to a privacy disclosure. It respects Do Not Track and Global Privacy Control; answers, search text, query strings, and referrers are not sent. Original lesson runtime files are untouched.

The owner created the GoatCounter account. The production endpoint is https://brainbeeprep-learn.goatcounter.com/count. Configure `NEXT_PUBLIC_GOATCOUNTER_ENDPOINT` in `.github/workflows/pages.yml` to the issued `https://ACCOUNT.goatcounter.com/count` endpoint. An empty value disables analytics entirely. Keep the dashboard private and individual-pageview storage disabled. Disable unnecessary location/device data in GoatCounter settings. Counts are estimates, not identified people. Direct standalone module pages do not load the website analytics adapter.

Run analytics regression tests with `pnpm exec vitest run`.

## Chapters 2 and 3, December 16, 2026

NeuroScope v1.0 RC4. Original HTML checksums verified against the release record. Editable archive retained outside this repository. Extracted embedded artwork without recompression, selected modules by hash, hid duplicate navigation and omitted standalone question banks. Verified all routes at 375 and 1280 pixels, exercised 16 players and checked both feedback branches on 25 checks. Detailed visual review of every animation frame remains open.
