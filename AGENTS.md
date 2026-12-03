# ICS 311 Study Hub — agent notes

- Build: `python build.py` concatenates the `src/*.js` files listed in `build.py` (order matters) plus `styles.css` and the crib-sheet markdown into `dist/index.html`. `python build.py --pdf` also renders the 2-page crib-sheet PDFs (needs Chrome/Edge).
- New `src/*.js` files must be added to the list in `build.py`.
- Preview: `python -m http.server 8765 --directory dist`, then open `http://localhost:8765/#<topicId>` (e.g. `#t12b`) or `#<group>-learn` (`mt1`…`mt4`, `final`).
- Topic ids: see `GROUPS` in `src/course.js`.
- Per-topic content: `LECTURE` (src/lecture.js), `GROUND` ground-up explanations (src/ground.js renderer; content in ground-mt12.js, ground-mt34.js, ground-final.js), `DEEP` (src/deep.js).
- Record user-facing changes in `changelog.md` under the current version.
