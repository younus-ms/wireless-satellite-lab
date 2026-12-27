# Code guide — Wireless Signals & Satellite Lab

Everything is plain JavaScript with no external library. The build merges the files into one HTML file.

## template.html
One HTML page with placeholders: `/*{{STYLES}}*/`, `/*{{CORE}}*/`, `/*{{LIB}}*/`, `/*{{STATIONS}}*/`. No web fonts and no libraries, so the page runs offline.

## styles.css
All styling: colours, cards, the stage, the station rail and the language switch. Direction follows `dir` on the `html` element.

## core.js (engine)
- `LAB.define` registers a station.
- Language: `LAB.lang` from `?lang=`, `localStorage` or Arabic; `LAB.t`/`LAB.pick` choose text; `LAB.fx` isolates formulas so bidi does not reorder them.
- `LAB.fmt`/`LAB.si` format numbers and engineering units (2.4 GHz).
- `LAB.CATS` holds the nine categories.
- `ui.slider/segmented/toggle/text/button` are the controls.
- `makeStage` creates a retina-aware canvas that redraws on resize.
- `makeMetric` builds a number tile.
- `render` routes between the index and stations via `#/sN`.

## lib.js (drawing library and factory)
- `LAB.Q` and `LAB.erfc` compute error rates.
- `LAB.qam`, `LAB.psk`, `LAB.randn` generate constellations and noise.
- `LAB.view` is the drawing facade: `plot` (linear and log axes, series, lines, markers), `bars`, `iq` (constellation), `polar` (antenna pattern), `wave` (time waveform and bits), `band` (spectrum strip), `scene` (raw drawing), `text`.
- `LAB.simple` is the station factory: it builds a station from a spec (title, metrics, controls, `render`) and handles the stage, tiles and redraws.

## station-NNN-*.js
One station per file calling `LAB.simple({...})` with bilingual `title/card/fact/tryThis/model/source`, `metrics`, `controls`, and `render(view, state, metrics, api)` which computes the numbers, draws with `view`, updates the tiles and writes the takeaway.

## plain-notes.js
One object keyed by station number, each with `ar` and `en` arrays of paragraphs for the collapsed "Plain explanation" section: what the station means in plain words, one everyday analogy, where the on-screen numbers come from, and why it matters. Text only — it changes no number, formula or drawing. `core.js` renders it through `plainHTML(num)`, and `build.mjs` appends the file after the stations.
## build.mjs
Reads the template, styles, engine, library and every station file, validates numbers and required fields, and writes `Wireless-Satellite-Lab.html`.
