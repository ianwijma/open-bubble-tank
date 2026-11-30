# Soap Tank cleanup: remaining tasks

Audit of branch `v2` at `ce9eecb`, run on 2026-11-30 by five independent crawls (game data, simulation and core code, UI/render/services, tests and fixtures, documents and public surfaces). Nothing was changed, and no tests or builds were run.

**This file belongs to the old repository only.** It quotes the old names, so it must never be copied into the `v2` tree or the new repository.

Detailed findings, with every file, line and quote, are in `docs/v2-cleanup-audit/`:

| Report | Covers |
| --- | --- |
| `data-crawl.md` | All 41 files in `src/game/data` |
| `sim-core-crawl.md` | `src/game/simulation` and `src/game/core` (127 files) |
| `ui-render-crawl.md` | `src/app`, `src/components`, `src/game/render`, `src/game/assets`, `src/game/services` (90 files) |
| `tests-crawl.md` | `tests/`, `e2e/`, `tools/` |
| `docs-public-crawl.md` | Documents, config, images, GitHub and hosting |
| `licenses.tsv` | License of each of the 124 packages in `bun.lock` |

## Verdict

The cleanup plan was carried out, but the tree does not meet the goal "no references to the original game and nothing copied from it".

- **References remain**, some of them visible to players, and one set is hidden inside encrypted data where a text search cannot find it.
- **Copied content remains by decision.** The plan chose the lightest cleanup level and kept the original's tank designs, texts, layouts, animation data and rules. That decision and the goal above contradict each other; section B lists what the decision keeps.
- **The old project is still fully public**, including a live site that names the original game.

No legal review has been done. This list says what is copied from the original; it does not say what is or is not infringement.

Sizes: XS under an hour, S a few hours, M about a day, L several days, XL a workstream.

## A. References to the original game (fix regardless of other decisions)

| ID | Task | Where | Size |
| --- | --- | --- | --- |
| A1 | **Remove the maker's name from the built-in tanks.** 72 tanks and 2 allies have the author "Hero Interactive"; players see "By Hero Interactive" in the tank viewer and on every upgrade card. Also blank the two `initialText: "by Hero Interactive"` entries. | `tanks.json`, `allies.json`, `upgrade-screen.json`; shown by `tank-viewer.tsx:557`, `upgrade-panel.tsx:263` | S |
| A2 | **Remove the encrypted tank codes.** All 75 `sourceCode` strings decrypt to a header containing the author: 72 say "Hero Interactive", 3 say "Jason". Renaming the `author` field (A1) leaves these in place, and "Copy Code" hands them to players. Identity falls back to the plain fields when `sourceCode` is missing; about 31 files and several tests read it. | `tanks.json`, `tank-identity.ts`, `profile.ts`, tests | M |
| A3 | **Replace the original's tank-code key.** The salt `m7U5kDYy5W` and the cipher are the original game's, and two tests copy the salt. Either bring the planned new code format forward or accept this until then (decision D1). | `src/game/services/tank-code.ts:5`, `tests/tank-code.test.ts:40`, `e2e/creator-save-dialog.spec.ts:57` | L |
| A4 | **Remove the six texts that name the game.** Four flavor texts ("Bubble Tanks", "BT3", "Hero Interactive interns") and two part summaries, ids 6001 and 6003 ("the player's Bubble Tank"). | `parts.json` | XS |
| A5 | **Remove other real names.** Author "Jason" on 3 tanks (Tester, Tester Tiny, Rockets); placeholder texts "Physter" and "by Tomas" (twice each, shown when a value is missing); the tank "The Eric". | `tanks.json`, `tank-viewer.json`, `tank-viewer-art.tsx:50` | XS |
| A6 | **Remove sponsor and online-service leftovers.** The "Play More Games" button name `btnPlayMoreGames_mc`; buttons "Share it online!", "Search for tanks online" and "Enter tank ID", which all end in "is not connected"; "You cannot submit tanks…"; the discarded "server preference" random draw (removing it changes the random sequence, so recorded expectations move); the retired lock row. | `hud-geometry.json`, `pause-motion.ts:9`, `creator-dialogs.ts:51`, `world.ts:1127`, `settings-screen.ts:210`, `creator-save-dialog.tsx`, `tank-viewer.tsx` | M |
| A7 | **Remove original class and method names.** In error strings (`EnemyAI.Run`, `MoveAvatarToNewBubblefieldLocation`, `Healer AcquireTarget`), comments (`EBehaviorHealer`, `APassiveForcefield`, `GetDefaultTank`, `DeathAnimPart3`), identifiers (`damageDoneIncr`, `adjustBubblefieldObjects`, `secondSetup`, `bfStartDisplay`, `legacyShieldFilm`), a Flash error code `#1069`, and `Run49–56`, which reads as a line range of the decompiled code. | `world-flow.ts`, `healer-target.ts`, `turrets.ts:15`, `forcefield.ts:15`, others | S |
| A8 | **Reword provenance comments.** About 110 in about 50 source files ("shipped", "authored", "measured", "Bytecode", "base movie"), plus about 40 in tests. Includes `tests/field-birth-order.test.ts:55`, which cites "PR152 1f28a46" from the old repository. | `src/game/simulation`, `src/game/core`, `tests/` | M |
| A9 | **Decide each "kept quirk".** 45 comments in 30 files say odd behaviour is kept because the original did it. For each: fix the behaviour, or keep it with a plain design reason. Fix the three "Excedes" misspellings. | `weapons.ts:219`, `weapon-targets.ts:20`, `healing.ts:170`, `editor-validation.ts:7,11,12`, others | M |
| A10 | **Retitle tests.** About 53 titles in about 35 files use provenance words (native 12, measured 21, imported 4, shipped 2, reference 3, quirk-preservation 11). | `tests/`, `e2e/` | S |
| A11 | **Remove the two tests that need the original's tank catalog.** They read `SOAPTANK_BUILTIN_TANKS_FILE`, which nothing in the new repository can supply. Drop the README entry too. | `tests/tank-code.test.ts:20`, `tests/roster-identity.test.ts:24`, `README.md:44` | XS |
| A12 | **Stop passing the original's font names to the browser.** "Accidental Presidency", "GoldyRound" and "Billo" are named in the data (123 uses); two panels pass them straight to CSS. No font file is shipped. | `pause-panel.tsx:183`, `win-panel.tsx:83`, layout data | S |
| A13 | **Fix the branding note.** The recorded image prompt says "inspired by an aquatic Flash arcade visual style", and line 34 says the recorded prompts were edited to remove other games' names. | `assets/branding/README.md:15,34` | XS |
| A14 | **Rewrite the documents.** About 75 lines of the plan allude to the original, "classic" or the cleanup itself; remove the subsections at lines 162–175 and 177–186 and the dated decision log at 843–847. Also `README.md:7`, `AGENTS.md:13`, `goals.markdown:3,10,12`, `docs/architecture.md:3,30`. Line 867 of the plan states publicly that no legal review was done. | `docs/v2-plan.md` and the guidance documents | M |
| A15 | **Correct the licensing text.** `NOTICE.md` says the license covers the project's code, then excludes `src/game/simulation` and `src/game/core`, which is most of the code. "No original artwork is bundled" is too strong given section B. Tailwind is listed as a runtime dependency; `allies.json` and bundled transitive packages are missing. | `NOTICE.md`, `README.md:9` | S |

## B. Content copied from the original (kept by the plan's decision; needs decision D2)

| ID | What is copied | Extent | Size to replace |
| --- | --- | --- | --- |
| B1 | Part flavor text, word for word including the original's typos | 81 texts, about 1,275 words, in `parts.json`; 4 win-screen lines in `win-geometry.json` | M |
| B2 | Tutorial, editor guide and dialog text, including leftover developer placeholders ("Blah blash…", "temporary text") | `creator-guide.json`, `creator-dialogs.json`, `tutorial-art.json` | M |
| B3 | Tank and part names | 75 tank names (about 16 distinctive), 93 part names (about 14 distinctive); achievement and enemy names such as "David and Goliath", "Pew Pew" | S |
| B4 | Other parties' names used as tank names or jokes | Tanks "Blade Runner", "Punisher", "Loki", "Insidious"; catchphrases in flavor text | XS |
| B5 | The 75 built-in tank designs and their stats | `tanks.json` (374 KB) | L |
| B6 | Waves and enemy roster | `waves.json`, `roster.json` | M |
| B7 | Animation timelines: the original animators' per-frame transforms | six timeline files, the largest `mock-part-timelines.json` (725 KB) | XL |
| B8 | Screen and editor layouts, taken from the original's coordinates, with Flash instance names (`*_mc`, `*_txt`: about 3,100 in data, over 300 in code) and numeric symbol ids hard-coded in about 15 source files | most of `src/game/data`; `collision-sound.ts` first among the code | XL |
| B9 | The look of the stand-in artwork: original colours, highlight positions, glow settings and play-field size; only the shapes are simplified to ellipses. Someone who knows the game will recognise it. | `mock-part.ts:44,69`, `asset-pack.ts:166`, `symbol-view.ts`, `glow-filter.ts` | XL (workstream J) |
| B10 | The rules, rebuilt from the decompiled code | `src/game/simulation`, `src/game/core` | not replaceable short of a rewrite |
| B11 | Test fixtures that are recordings of the original game running in a Flash player. The cleanup renamed labels; every number is unchanged. | all 19 JSON files in `tests/fixtures` (6.8 MB), read by about 30 test files | M to shrink, L to replace |
| B12 | Sound: no copied melodies or samples. Carried over are the original's sound id numbers (561–568), volumes, fade lengths and voice limit. | `src/game/services/*audio*` | XS |

## C. Outside the tree (owner only)

| ID | Task |
| --- | --- |
| C1 | **Take down or protect `open-bubble-tank.vercel.app`.** It is live with the title "Open Bubble Tank · Bubble Tanks 3" and a description that names the original. Clear the old repository's homepage field. |
| C2 | **Make the old repository private and rename it.** It is public with 182 branches, the tags `classic` and `classic-v1`, 338 workflow runs and the full history. It has no forks, stars or watchers, so making it private hides the history completely. |
| C3 | **Decide on PRs #167 and #168** (recreation history archives) before C2. |
| C4 | **Make `soaptank` private until the commit is checked.** It is public and empty. Its description says "for browser and phone" before phones are supported. |
| C5 | **Match the default branch.** `soaptank` defaults to `develop`; CI, `README.md` and `docs/delivery.md` use `master`, so the full suite would never run on pushes. |
| C6 | **Use a noreply address for the squashed commit.** The checkout is configured with a personal address. |
| C7 | **Choose the contributor agreement template**, add the text and the README explanation, and set up CLA Assistant. |

## D. Hygiene and dead code

| ID | Task | Size |
| --- | --- | --- |
| H1 | **Rename the "mock" vocabulary.** 22 source files (13 exported names, 10 CSS classes, 3 file names), 9 test and tool file names, about 40 test and tool files that use the names, the CI job "Rules, build and mock browser" (also update `docs/delivery.md:17` and branch protection), `AssetPack`/`AssetGate`, and the footer `PLACEHOLDER ARTWORK` / `YOUR DEVICE` at `game-shell.tsx:638`. Proposed names are in `ui-render-crawl.md`. | M |
| H2 | **Strip data nothing reads:** `isPO3` (8,286 entries), `leafSymbols`, `spreadMode`, `backgroundClipDepth`, minimap `connector`, `staticIds`; delete `src/game/data/whip.json`. | S |
| H3 | **Shrink the fixtures.** `actor-clock-a/b` (3.4 MB) are read for about 15% of one field; reduce to the values read. Strip unread keys (`design` blocks, `sourceMatches`, `receiverMatches`, `parentMatches`, `inputs`, `wrappers`, `derived`) and leftover labels ("original", `*-glue`, `authored-1659…`). | M |
| H4 | **Remove tests that only test a recording:** 4 of 5 declarations in `tests/effect-clock.test.ts`; `tests/text-engine.test.ts:17` and `:33` with `text-contact.json`. | S |
| H5 | **Decide on test-only modules:** `display-geometry.ts`, `static-text-geometry.ts`, `field-queries.ts`, `field-population.ts`, `mine-timelines.ts` and their tests and fixtures (about 1,300 lines, 1.3 MB). | S |
| H6 | **Remove dead probes and outputs:** 12 unread values in `tools/fixtures/browser.ts:93-129`; `collapse.ts:248,250`; the empty loop at `glows.ts:138-143`; `screens.tsx:39,139`; `pause-flow.tsx:37`; the playthrough's `inputDigest` and `downGrades`; 111 screenshots written to `test-results/mock-*.png` and never compared; `e2e/audio-windows.spec.ts`, which duplicates `tests/audio.test.ts`. | S |
| H7 | **Remove half-removed shapes:** the one-member `MenuTarget` union (`menu-hit.ts:5`); the unused `frame` argument of `AssetPack.part`; the no-op `core/target-lock.ts` hook (4 calls in `world.ts`); exports only tests use (`beamWallDistance`, `validateBuild`, `mapPoint`, `massiveChargeFrame`, `viewerEditWarning`, `upgradeCardMatrix`, `CREATOR_AUTHOR`); move `emptyInput` to a test helper. | S |
| H8 | **Config fixes:** wire `SOAPTANK_FIXTURE_PORT` through `playwright.config.ts:28` and the 75 specs that hard-code 3102, or drop it from the README; remove `*.swf` and the `.env.example` exception from `.gitignore`; the plan's claim that the game "opens straight into play" (`v2-plan.md:283`). | S |
| H9 | **Player wording left from the old loader:** "Unable to prepare the artwork.", "Online sharing is offline", "Playing as Guest", "Everything plays offline", "This code uses the tank code format."; default author "Soap Tank" for player-made tanks (`creator-save-dialog.tsx:83`). | S |

## E. Gates before the new repository goes public

| ID | Gate |
| --- | --- |
| G1 | `bun run format:check`, `bun run check` and the full browser suite pass on the final tree. Not run since the merge on 2026-11-17. |
| G2 | Someone plays the cleaned game in a browser. Not done yet. |
| G3 | The name search passes, **including a search of decrypted tank codes and reassembled per-letter text**; a plain text search missed A2. |
| G4 | `LICENSE` matches the published AGPL-3.0 text. Confirmed byte-identical against an archived copy; gnu.org itself timed out. |
| G5 | Dependency licenses: all 124 packages resolved, none unknown, all commonly treated as compatible with AGPL-3.0. Not checked inside each package. |

## Decisions (Ian, 2026-11-30)

| ID | Decision |
| --- | --- |
| D1 | **Tank codes stay** in the original's format for now, with the built-in tanks. The author "Hero Interactive" is replaced by "Unknown author", in the `author` fields and inside the encrypted codes (A1 and the name part of A2). A3 waits for the new code format. |
| D2 | **Copied texts and names (B1 to B4): to be revisited.** No decision yet. The built-in tanks, animation and stand-in artwork (B5, B7, B9) stay; the tanks are overhauled later anyway. |
| D3 | **Recorded fixtures (B11) stay for now** and are regenerated from Soap Tank's own engine later. |
| D4 | **Flash vocabulary in the engine stays** until the code modernization phase. |
| C1 | **The live old site is fine** as it is. |

## Progress

| Task | State |
| --- | --- |
| A1, A2 (name only) | Done on branch `t3/unknown-author`: 72 tanks, 2 allies, both `initialText` entries, and the 72 codes re-encoded with their existing key prefixes. The three tanks by "Jason" are unchanged. |

## Not covered by this audit

- Code bodies in `src/game/simulation` and `src/game/core` were read in full for about 11 files; the rest were covered by comments, string literals and targeted searches.
- The decrypted part rows inside the tank codes; only the header fields were read.
- Whether the placeholder texts in A5 appear on screen; the game was not run.
- Vercel project settings and preview addresses, the domain registrar, and search-engine or archive copies of the old site and repository.
- Whether the icon images carry the watermark their metadata declares.
