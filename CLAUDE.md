# CLAUDE.md

This file guides Claude Code (claude.ai/code) when working in this repository.

## Project

**Bit Lab — Numeral Systems Toolkit**: a single static web page for working with numeral systems (binary, decimal, hex conversion, ASCII lookup, float/bit patterns). There is no build step, package manager, or test suite.

## Layout

- `index.html` — the entire app. It is a **self-unpacking bundle** exported from a design tool, not hand-written source.
- `CLAUDE.md`, `.gitignore` — repo housekeeping.

## How `index.html` is structured

- Top: an HTML comment with the Google Fonts **SIL OFL 1.1 license** for the packed Inter, Inter Tight and JetBrains Mono fonts. The file requires this comment to stay in place whenever the file is passed on — never remove it.
- `<script type="__bundler/manifest">`, `__bundler/template`, `__bundler/ext_resources`, `__bundler/page_order` — packed data (base64 assets, fonts, the app template). These are machine-generated and very long lines.
- A plain `<script>` near the end is the loader: on `DOMContentLoaded` it unpacks the manifest and renders the template. The app itself uses React and ReactDOM loaded from the jsDelivr CDN.

**Mobile layout:** the template carries a `<meta name="viewport">` tag (also in the outer loader `<head>`) and a block of phone styles appended to the app stylesheet just before `</helmet>`, starting at the comment `/* ---- Mobile layout`. Below 760px it dissolves the sidebar (`display: contents`) into a brand bar, a sticky horizontally scrolling tool strip, the tool, then the cheat-sheet and credits; bands stack, bit cells shrink. Many layout rules are inline styles, so overrides there need `!important`. Re-check both a 375px and a 1440px viewport after layout changes.

**Editing:** don't hand-edit the packed base64/manifest blobs. For changes, either re-export the page from its source tool, or first unpack the bundle into editable source files and work from those. Small text tweaks inside `__bundler/template` are possible but must keep the JSON/HTML escaping intact.

## Running

- Open `index.html` directly in a browser, or serve the folder statically (e.g. `npx serve .`).
- Needs network access for the React CDN scripts; fonts are embedded.

## Deploying

Plain static site, so it deploys as-is to Vercel or GitHub Pages with no build command (`index.html` at the root).

## Repo

- GitHub: `alexpanmksg/Bit-Lab` (public), default branch `main`.
- Live site: GitHub Pages, deployed from `main` at the repo root — https://alexpanmksg.github.io/Bit-Lab/ . Every push to `main` redeploys.
