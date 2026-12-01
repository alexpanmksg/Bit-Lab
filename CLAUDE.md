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

**Editing:** don't hand-edit the packed base64/manifest blobs. For changes, either re-export the page from its source tool, or first unpack the bundle into editable source files and work from those. Small text tweaks inside `__bundler/template` are possible but must keep the JSON/HTML escaping intact.

## Running

- Open `index.html` directly in a browser, or serve the folder statically (e.g. `npx serve .`).
- Needs network access for the React CDN scripts; fonts are embedded.

## Deploying

Plain static site, so it deploys as-is to Vercel or GitHub Pages with no build command (`index.html` at the root).

## Repo

- GitHub: `alexpanmksg/Bit-Lab` (private), default branch `main`.
