# Learning-only edition verification

Verified December 7, 2026.

- Production build, TypeScript, and ESLint pass.
- Home, library, and all 17 lesson routes return HTTP 200.
- Removed standalone practice, mock-test, and progress routes return HTTP 404.
- All 38 imported runtime files match the original integrated website by SHA-256. The manifest includes artwork, HTML with inline interaction scripts, external controllers, styles, and presentation adapters.
- All local asset references in lesson HTML resolve.
- All 17 lessons were opened in the browser at desktop and 390-pixel phone widths. Visible titles match the selected module, artwork loads, and the iframe grows to the lesson height. Mobile content does not horizontally overflow.
- Representative Chapter 1 knowledge-check incorrect, retry, and correct feedback paths pass.
- Representative Chapter 6 animation next-step and playback controls advance the diagram and step indicator.
- Chapter 5 rule-switching activity rejects an incorrect choice, accepts the correct choice, and advances to the next round.
- Original website source, public assets, and documentation remain unchanged, verified against a before/after hash manifest.

These checks are a migration regression review, not scientific certification or an exhaustive retest of every animation state and every question. The source runtime logic is unchanged. GitHub publication includes runtime files only; editable source archives and internal audits remain outside this public repository.
