# ICS 311 Study Hub — agent notes

- Build: `python build.py` concatenates the `src/*.js` files listed in `build.py` (order matters) plus `styles.css` and the crib-sheet markdown into `dist/index.html`. `python build.py --pdf` also renders the 2-page crib-sheet PDFs (needs Chrome/Edge).
- New `src/*.js` files must be added to the list in `build.py`.
- Preview: `python -m http.server 8765 --directory dist`, then open `http://localhost:8765/#<topicId>` (e.g. `#t12b`) or `#<group>-learn` (`mt1`…`mt4`, `final`).
- Topic ids: see `GROUPS` in `src/course.js`.
- Per-topic content: `LECTURE` (src/lecture.js), `GROUND` ground-up explanations (src/ground.js renderer; content in ground-mt12.js, ground-mt34.js, ground-final.js), `DEEP` (src/deep.js).
- Topic page layout: `topicShell` (course.js) renders a `.tp-head` header plus hidden `.tp-src[data-part]` parts (notes, explore, dive, watch, practice); `mountTopic` (layout.js) turns them into tabs and Cornell panels on first visit. The Topic 16–17 pages in index.html are converted to the same shell at load.
- Read aloud: `src/tts.js`. Engines load from CDNs at runtime (nothing vendored): Piper via `@diffusionstudio/vits-web@1.0.3` + `en_US-ljspeech-medium` (public domain; the only Piper English voice that is), Kokoro via `kokoro-js@1.2.1` (q8, WASM). Kokoro WebGPU output was corrupt in Chrome 150/158 on AMD, so it isn't used. Keep voices public-domain/permissively licensed (no CC BY-NC voices such as hfc_*).
- Home showcase (`src/showcase.js`): exam countdown (`EXAMS_AT`), topic marquee, Topic of the day; runs from `renderHome`. Motion (`src/motion.js`): `MOTION.page(pg)` is called at the end of `route()`. Scroll reveals only hide elements an IntersectionObserver is watching (`.motion .rv`), mark them `data-rv`, and remove the classes after revealing; anything inside `.qa` is never hidden. All motion is off under `prefers-reduced-motion`.
- Deploy: commit on `main`, push, then merge `main` into `gh-pages` (use a worktree), run `python build.py` there, copy `dist/index.html` to the root `index.html`, commit and push `gh-pages`.
- Record user-facing changes in `changelog.md` under the current version.
