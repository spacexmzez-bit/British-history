# Britishania (`British-history`) — v1.0 Release

An interactive historical storytelling game covering 1,100+ years of the British monarchy—from the pre-927 Anglo-Saxon prologue through King Charles III—written in plain, everyday English with Wikipedia-style cross-arc character links, an interactive Ancestor Lineage Explorer, a Crown-vs-Parliament Power Gauge, muteable Web Audio feedback, and a dedicated verified Sources page.

## Highlights
- **8 Full Playable Arcs** (54 interactive chapters + 39 end-of-arc quiz questions)
- **58 Cross-Linked Characters** (royals & non-royal power players) with instant Wikipedia-style dossiers showing every arc & scene where they appear
- **57 Verified External Sources** (Britannica, Royal.uk, UK Parliament, UK Legislation, Royal Museums Greenwich, Historic Royal Palaces, Wikipedia) — zero invented historical data
- **Interactive System Power Gauge** scrubbing 7 constitutional stages from the Anglo-Saxon Witan to modern constitutional monarchy
- **Interactive Ancestor Lineage Chain** tracing 21 key bloodline bridges from Alfred the Great to Charles III
- **Keyboard Shortcuts & Audio**: Use `←` / `→` in Play view to step chapters, `Esc` to close drawers, and toggle synthesized Web Audio SFX from the top bar

## Flat-Root Repository Layout (Zero Subfolders)
All 16 files live directly in the repository root for zero-config GitHub Pages hosting:
- `index.html`, `styles.css`, `app.js`, `README.md`
- `data-sources.js`
- `data-characters.js`, `data-characters-p3.js`, `data-characters-p4.js`
- `data-arc1-houses.js` through `data-arc8-weird.js`

## Deploy on GitHub Pages
1. Upload all 16 files directly to the root of your `British-history` repository.
2. Go to **Settings → Pages**, set **Source** to `Deploy from a branch`, choose `main` / `/ (root)`, and save.
