# CLAUDE.md

Guidance for Claude Code when working on this repository. README.md is the human-facing guide; read it for the tool list and project tour.

## What this is

**Bit Lab**: a five-tool numeral-systems web app (base converter, missing-bit solver, ASCII lookup, storage units, download calculator) built with React 19 + Vite, plain JavaScript (JSX), plain CSS. It's deployed to GitHub Pages at https://alexpanmksg.github.io/Bit-Lab/ from repo `alexpanmksg/Bit-Lab` (public, branch `main`).

## Commands

```bash
npm install
npm run dev       # http://localhost:5173/Bit-Lab/   (note the /Bit-Lab/ base path)
npm test          # Vitest, runs src/**/*.test.js once
npm run build     # → dist/
npm run preview   # serve dist/
```

## Architecture

- `src/lib/*.js`: **all calculations**, as pure functions with no React or DOM. Each module has a sibling `*.test.js`. User-facing strings that come out of calculations (error messages, "working" lines, hints) are produced here too.
- `src/tools/*.jsx`: one component per tool. These handle UI only: they hold input state with `useState`, call `src/lib`, and render.
- `src/tools.js`: the tool registry (id `s01`–`s05`, number, tab label, icon path, group, caption/title/lead copy). `Sidebar` and the section header read from it.
- `src/App.jsx`: owns `activeId` and the converter input `{ mode, text }`. The converter input is shared with `AsciiLookup` (picking a character sets `mode: 'ascii'`, and "Open in converter" switches to `s01`). All tools stay mounted inside `.tool-slot` wrappers toggled with `hidden`, so their inputs survive tab switches. Keep it that way.
- `src/components/`: shared UI (`Sidebar`, `FullscreenButton`, `PillGroup`, `ResultBand`, `Icon`).
- `src/styles/global.css`: design tokens (`--sage`, `--orange`, `--bg`, fonts…) at `:root`, then component classes. `src/styles/mobile.css` is the ≤760px phone layout.

## Conventions

- New or changed maths goes in `src/lib` with tests. Keep the existing test cases, which come from the course questions (46, `000XXX01`=25, `1010YYY0`=160, 5 MB @ 10 Mbps = 4 s, …).
- Don't use inline styles for layout. Add a class in `global.css` and use the tokens. The only inline styles are CSS custom properties passed as data (`--band-columns` in `ResultBand`, `--tab-count` in `Sidebar`).
- Class names `.tab .pill .chip .inp .lbl .band .bit .prow .tile .urow .ascii .work .cap` and the state modifiers `.on` / `.match` / `.solved` / `.o` / `.m` come from the original design. Reuse them instead of inventing parallel ones.
- Phone layout: `.sidebar` is `display: contents` below 760px, and its children are re-ordered around `.panel` with `order`. After any layout change, check at 375×812 and 1440×900 that there's no horizontal overflow (`document.documentElement.scrollWidth` should equal the viewport width).
- Keep the accessibility attributes: `aria-current` on the active tab, `aria-pressed` on pills, `aria-label` on bit/ASCII buttons and groups, and `label` `htmlFor` paired with input `id`s.
- The copy (captions, leads, messages) is deliberate. Don't reword it unless asked.

## Deployment

- `.github/workflows/deploy.yml` runs on every push to `main`: `npm ci` → `npm test` → `npm run build` → upload `dist/` → deploy to Pages. If the tests fail, nothing is deployed.
- The Pages source is **GitHub Actions** (not a branch). `vite.config.js` `base` must stay `'/Bit-Lab/'` unless the repo name or domain changes.
- Pushing to `main` is a production deploy, so confirm with the user before pushing.

## Don't

- Don't edit `archive/claude-design-bundle.html`. It's the original Claude Design export, kept for reference, and it isn't built or deployed.
- Don't commit `dist/` or `node_modules/` (both are gitignored).
