# Bit Lab — Numeral Systems Toolkit

**Live site:** https://alexpanmksg.github.io/Bit-Lab/

Bit Lab is a small web app for number-system and data-unit questions. It has five tools:

| # | Tool | What it does | Course questions |
|---|------|--------------|------------------|
| 01 | **Base converter** | Type a value in decimal, binary, hex or ASCII and see it in all the others. Tap a bit to flip it. Shows the place-value sum and the divide-by-2 working. | Q 1.6 – 1.10 |
| 02 | **Missing-bit solver** | Enter a pattern like `1010YYY0` (letters or `?` = unknown bits), optionally with a target value, and see every combination and which one fits. | Q 2.1 – 2.4 |
| 03 | **ASCII lookup** | Decimal codes for a–z, A–Z and 0–9. Pick one to see its binary and hex, then open it in the converter. | Q 3.1 – 3.2 |
| 04 | **Storage units** | Convert between bits, bytes, KB, MB, GB and TB using ×1024 (binary) or ×1000 (SI). | Q 1.1 – 1.5 |
| 05 | **Download calculator** | Solve for download time, file size or connection speed from the other two (MB × 8 = Mb). | Q 4.1 – 4.5 |

It works on desktop and phones. Below 760px wide the layout switches to a single column with a swipeable tool bar pinned to the top.

---

## Quick start

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install        # once, to install dependencies
npm run dev        # start the dev server → http://localhost:5173/Bit-Lab/
npm test           # run the unit tests
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

The dev server reloads the page as you save files.

---

## Project structure

```
index.html                 Page shell: <head>, fonts, and the #root element React renders into
vite.config.js             Vite + Vitest config (base path /Bit-Lab/)
src/
  main.jsx                 Entry point: renders <App/> and loads the CSS
  App.jsx                  Layout (sidebar + main panel) and which tool is active
  tools.js                 Tool registry: names, icons, captions and descriptions
  components/              Reusable UI pieces
    Sidebar.jsx              Logo, tool tabs, cheat-sheet, credits
    FullscreenButton.jsx     Fullscreen toggle
    PillGroup.jsx            Row of toggle buttons (one selected)
    ResultBand.jsx           Orange strip of result values
    Icon.jsx                 One-path SVG icon
  tools/                   One component per tool (the UI)
    BaseConverter.jsx
    MissingBitSolver.jsx
    AsciiLookup.jsx
    StorageUnits.jsx
    DownloadCalculator.jsx
  lib/                     The maths: plain functions, no React, each with a *.test.js
    format.js                Number formatting helpers
    convert.js               Parsing/converting between bases, bit grid, working
    missingBits.js           Missing-bit solver
    storage.js               Storage unit conversion
    download.js              Download time / size / speed
  styles/
    global.css               All styles, with colours and fonts as CSS variables at the top
    mobile.css               Phone layout (≤ 760px)
.github/workflows/deploy.yml  Builds and publishes to GitHub Pages on push to main
archive/claude-design-bundle.html  The original Claude Design prototype (reference only)
```

### How it fits together

- **`src/lib/`** holds all the calculations as pure functions (input → output, no UI). This is where to fix a wrong answer, and where the tests live.
- **`src/tools/`** components call those functions and render the results. They keep their own input state with `useState`.
- **`App.jsx`** owns two pieces of state: which tool is active, and the converter's input (`mode` + `text`). The converter input lives in `App` because the ASCII lookup uses it too: picking a character loads it into the converter.
- All five tools stay mounted, and the inactive ones are hidden. That way your inputs are still there when you switch back to a tool.

---

## Common changes

### Fix or change a calculation
Edit the function in `src/lib/`, add a test case to the matching `*.test.js`, run `npm test`.

### Change text on a tool
- Tab label, caption, title or one-line description → `src/tools.js`
- Labels, placeholders and messages inside a tool → the tool's component in `src/tools/`, or the lists at the top of its `src/lib/` file (e.g. `MODES`, `PRESETS`, `UNITS`, `FIELDS`)
- Error messages and working text → `src/lib/`

### Add a tool
1. Write the maths in a new `src/lib/yourTool.js` with a `yourTool.test.js`.
2. Build the UI in `src/tools/YourTool.jsx` (copy the closest existing tool as a starting point).
3. Add an entry to `TOOLS` in `src/tools.js` (id, number, label, an icon path from a 24×24 icon set such as [Lucide](https://lucide.dev), group, caption, title, lead).
4. In `src/App.jsx`, add a `<div className="tool-slot" hidden={activeId !== 'yourId'}>` with your component.
5. Check it on desktop and at phone width (375px).

### Change colours or fonts
Colours and font stacks are CSS variables at the top of `src/styles/global.css` (`--sage`, `--orange`, `--bg`, …). Fonts are loaded from Google Fonts in `index.html`.

### Phone layout
`src/styles/mobile.css` applies below 760px. On phones the sidebar uses `display: contents`, so its parts (brand, tool strip, cheat-sheet, credits) become siblings of the main panel and are re-ordered with `order`. Check any layout change at **375px** and **1440px** wide. In Chrome DevTools, use the device toolbar to do this.

---

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs the tests, builds with Vite, and publishes `dist/` to GitHub Pages. If the tests fail, nothing is deployed. You can follow each run in the repo's **Actions** tab.

- GitHub Pages must be set to **Settings → Pages → Source: GitHub Actions**.
- `base: '/Bit-Lab/'` in `vite.config.js` must match the repo name. If you rename the repo or move to a custom domain, update it (a custom domain uses `'/'`).

---

## Where it came from

The first version was a prototype made in Claude Design and published as a single self-unpacking HTML file. That file is kept, unchanged, at [`archive/claude-design-bundle.html`](archive/claude-design-bundle.html) for reference. It isn't deployed or used by the build. This codebase is a straight rewrite of it into React and plain CSS, with the same behaviour, text and look, plus the phone layout.

One small thing in the prototype was never shown on screen: preset buttons for the download questions (4.1 `5 MB @ 10 Mbps`, 4.3 `100 MB @ 25 Mbps`, 4.4 `10 Mbps × 16 s`, 4.5 `8 Mbps × 40 s`). These would be easy to add to the Download calculator if you want them, using the same pattern as the Missing-bit solver presets.

## Credits

Built by [Alex Pan](https://www.linkedin.com/in/alexpanmk/).
Fonts: [Inter](https://github.com/rsms/inter), [Inter Tight](https://github.com/rsms/inter) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), served by Google Fonts under the SIL Open Font License 1.1.
