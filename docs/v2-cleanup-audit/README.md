# Cleanup audit reports

These are the reports of five separate audits of branch `v2` at `ce9eecb`, run on 2026-11-30. They are the evidence behind [`../v2-cleanup-tasks.md`](../v2-cleanup-tasks.md). Where a report and the task list disagree, the task list is right: it was corrected after review, and the reports were only corrected where noted below.

| Report | Covers |
| --- | --- |
| [`data-crawl.md`](data-crawl.md) | The 41 files in `src/game/data` |
| [`sim-core-crawl.md`](sim-core-crawl.md) | `src/game/simulation` and `src/game/core`, 127 files |
| [`ui-render-crawl.md`](ui-render-crawl.md) | `src/app`, `src/components`, `src/game/render`, `src/game/assets`, `src/game/services`, 94 tracked files |
| [`tests-crawl.md`](tests-crawl.md) | `tests/`, `e2e/`, `tools/` |
| [`docs-public-crawl.md`](docs-public-crawl.md) | Documents, config, images, GitHub and hosting |
| [`licenses.tsv`](licenses.tsv) | License of each of the 124 entries in `bun.lock` (122 distinct name and version pairs) |

## How to read them

- **They are snapshots.** Counts of branches, workflow runs and the like were true on 2026-11-30 and move.
- **They state what was observed, not what is lawful.** No legal review was done. Statements about what a player would recognise, where a name came from, or whether artwork was traced are the auditor's inference.
- **Scratch files are not included.** The reports mention working files (`comments.txt`, `strlits.txt`, `titles.json`, `audit/raw/`, `scripts/`, `SCRATCH/...`). Those were temporary and were not kept. Findings about the tracked tree can be re-derived from `git show ce9eecb:<path>`. Observations of things outside it (the live site, GitHub counts, package registry licenses, the archived license text) are dated snapshots and cannot.

## Known corrections

Corrected in the reports:

- `data-crawl.md`: "Copy Code" does not hand out the stored tank code. It encodes a new code from the plain fields (`src/components/tank-viewer.tsx:274`). The stored code is used for roster identity.
- `data-crawl.md`: the font name "Billo" occurs 7 times, not 6.
- `tests-crawl.md`: `bitmap-blur.json` is a standalone filter probe, not a capture of the game.
- `docs-public-crawl.md`: making the old repository private does not guarantee its history is gone; clones, archives and caches were not checked.

Not corrected in the reports; the task list has the right version:

- `data-crawl.md` counts 10 drawn paths in `upgrade-screen.json`; there are 14 path entries with 9 distinct outlines.
- `ui-render-crawl.md` says `pause-panel.tsx:183` passes original font names to the browser. The glyphs that line iterates are all Arial; only `win-panel.tsx:83` passes an original font name ("Billo").
- `tests-crawl.md` recommends removing `e2e/audio-windows.spec.ts` as a duplicate and calls 111 screenshots write-only. The browser spec decodes all eight sounds in a real audio context, which the rule test does not, and two of the screenshots feed pixel assertions (`creator-validation.spec.ts:108`, `viewer-rejections.spec.ts:58`).
- `tests-crawl.md` lists `wrappers` as unread in the text fixtures; `field-mask.json`'s `wrappers` is read by `tests/display-mask.test.ts`.
- `tests-crawl.md`: `tools/fixtures/collapse.ts` line 248 is `galleryHash`, 249 is `ids`, 250 is `nativeErase`.
- `sim-core-crawl.md`: `bfStartDisplay` occurs only in comments; `legacyShieldFilm` is the project's own helper name; the target-lock hook has one initialisation and three calls, and `tests/tactical-hud.test.ts:158` exercises it.
- `docs-public-crawl.md` section A gives a keep, reword or delete verdict per line of the plan. Three of its verdicts should not be followed as written: deleting the recorded risk decision at plan line 43, deleting the reasons for what was kept at lines 177–186, and moving the contributor-agreement deadline past the first commit. Those are recorded decisions; whether and how they are worded in public is the owner's call, and the agreement text stays part of the first commit (task C7).
