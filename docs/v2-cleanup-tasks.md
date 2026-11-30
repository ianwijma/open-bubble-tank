# Soap Tank cleanup: remaining tasks

Audit of branch `v2` at `ce9eecb`, run on 2026-11-30 by five independent crawls, then corrected after review. Paths and line numbers refer to that commit unless a row says otherwise. Nothing was changed by the audit.

**This file belongs to the old repository only.** It quotes the old names, so it must never be copied into the `v2` tree or the new repository.

The detailed findings are in [`v2-cleanup-audit/`](v2-cleanup-audit/README.md). That folder's README lists where the reports were wrong; where a report and this list disagree, this list is right.

## Verdict

The cleanup plan was carried out, but the tree does not meet the goal "no references to the original game and nothing copied from it".

- **References remain**, some visible to players, and one set sat inside encrypted data where a text search cannot find it.
- **Copied content remains by decision.** The plan chose the lightest cleanup level and kept the original's tank designs, texts, layouts, animation data and rules. Section B lists what that keeps.
- **The old project is still public**, including a live site that names the original game.

No legal review has been done. This list says what is copied from the original; it does not say what is or is not infringement. Statements about what a player would recognise, or where a name came from, are the auditors' inference.

**State on 2026-12-01.** `v2` is at `96bed9c`: #182, #184 and the five-layer stack #185 to #189 are merged. On that tree a case-insensitive search for the patterns of gate G3, and for "classic", finds nothing, and all 75 stored tank codes decrypt to "Unknown author". The credit in `NOTICE.md` and `README.md` no longer names the original game or its makers (owner's decision). `bun run check` (1,215) and the full browser suite (150) pass on it. The State column below is updated to match; the task descriptions are left as written.

## How to read the tables

- **IDs:** A = references to the original; B = copied content; C = outside the tree (owner only); H = hygiene and dead code; G = gates before going public; D = decisions.
- **State:** *open* (to do), *deferred* (decided to do later, with the decision that says so), *accepted* (decided to leave), *in PR* (done on an open pull request), *undecided* (needs the owner).
- **Size:** XS under an hour, S a few hours, M about a day, L several days, XL a workstream. Sizes cover the work described, not follow-on gameplay changes.

## Decisions (Ian, 2026-11-30)

| ID | Decision |
| --- | --- |
| D1 | **Tank codes and the built-in tanks stay**, in the original's code format. The author "Hero Interactive" is replaced by "Unknown author", in the plain fields and inside the stored codes. The new code format comes with the planned workstream. |
| D2 | **Copied texts and names (B1 to B4): undecided**, to be revisited. |
| D3 | **Built-in tanks, animation and stand-in artwork stay for now** (B5, B7, B9); they are overhauled in the planned workstreams. |
| D4 | **Recorded fixtures stay for now** (B11) and are regenerated from Soap Tank's own engine later. |
| D5 | **Flash vocabulary in the engine stays** until the code modernization phase. |
| D6 | **The live old site stays as it is.** |

## A. References to the original game

| ID | State | Task | Where | Size |
| --- | --- | --- | --- | --- |
| A1 | done (#182) | **Replace the maker's name as tank author.** 72 tanks and 2 allies (`swarm`, `mine`) had the author "Hero Interactive". Players see the author as "By …" in the tank viewer (`tank-viewer.tsx:557`) and "by …" on upgrade cards (`upgrade-panel.tsx:263`). Two stored `initialText: "by Hero Interactive"` placeholders in `upgrade-screen.json` (`widgets[4]` and `widgets[5]`, `fields[1]`) are always overwritten at run time; they are replaced too. | `tanks.json`, `allies.json`, `upgrade-screen.json` | S |
| A2 | done (#182, #185) | **Replace the name inside the stored tank codes.** Each of the 75 `sourceCode` strings decrypts to a header that starts with the author: 72 said "Hero Interactive", 3 say "Jason". The stored code is the tank's roster identity (`core/tank-identity.ts:5`). "Copy Code" does not hand it out: it encodes a fresh code from the plain fields (`tank-viewer.tsx:274`). The 72 codes are re-encoded with the new author and their existing key prefixes, so their identity strings change. | `tanks.json` | M |
| A3 | deferred (D1) | **Replace the original's tank-code key.** The salt `m7U5kDYy5W` and the cipher are the original game's; two tests copy the salt. | `src/game/services/tank-code.ts:5`, `tests/tank-code.test.ts:40`, `e2e/creator-save-dialog.spec.ts:57` | L |
| A4 | done (#184, #185) | **Remove the six texts that name the game.** Four flavor texts ("Bubble Tanks", "BT3", "Hero Interactive interns") and two part summaries, ids 6001 and 6003 ("the player's Bubble Tank"). They are the only part texts that name the game, so they can be reworded ahead of the wider rewrite in B1; the current tests do not assert these six. | `parts.json` | XS |
| A5 | done (#185) | **Remove other personal names.** Author "Jason" on 3 tanks (Tester, Tester Tiny, Rockets), also inside their codes. Stored placeholder texts "Physter" and "by Tomas" in `tank-viewer.json` (widgets 1176 and 1169, twice each); the viewer supplies real values for these fields, so whether a player can ever see them is not shown. The tank name "The Eric" may be a personal reference. | `tanks.json`, `tank-viewer.json` | XS |
| A6 | partly (#185): the button name is gone; the three online buttons remain | **Remove sponsor and online-service leftovers.** Button name `btnPlayMoreGames_mc` (`hud-geometry.json`, `pause-motion.ts:9`); buttons "Share it online!" (creator) and "Search for tanks online", "Enter tank ID" (viewer), which end in "…is not connected"; "You cannot submit tanks…" (`creator-dialogs.ts:51`); the retired lock row (`settings-screen.ts:210`). Separate, because it changes behaviour: the discarded "server preference" random draw at `world.ts:1127` shifts the random sequence when removed, so recorded expectations move. | as listed | M |
| A7 | done (#186) | **Remove original class and method names.** In error strings: `EnemyAI.Run`, `MoveAvatarToNewBubblefieldLocation`, `Healer AcquireTarget` (`world-flow.ts`, `healer-target.ts`). In comments: `EBehaviorHealer`, `APassiveForcefield`, `GetDefaultTank`, `DeathAnimPart3`, `bfStartDisplay`. As identifiers: `damageDoneIncr`, `adjustBubblefieldObjects`, `secondSetup`. Also the Flash error code `#1069` (`turrets.ts:15`), `Run49–56` (`forcefield.ts:15`), "dossier 06/07" (`src/game/data/weapons.ts:2`) and `infectedbubblepop_398` (`asset-pack.ts:502`). | as listed | S |
| A8 | mostly done (#186): about 189 uses of "authored" remain | **Reword provenance comments.** About 110 in about 50 files of `src/game/simulation` and `src/game/core` ("shipped", "authored" in the sense of "laid out in the original", "measured", "Bytecode", "base movie"), and about 40 in tests, including `tests/field-birth-order.test.ts:55`, which cites "PR152 1f28a46" from this repository. Lists: `sim-core-crawl.md`, `tests-crawl.md` section 5. | `src/`, `tests/` | M |
| A9 | done (#186) | **Triage the "kept quirk" comments.** 45 comments in 30 files say odd behaviour is kept because the original did it (for example `weapons.ts:219`, `weapon-targets.ts:20`, `healing.ts:170`). This task only decides, per comment, between "keep, with a plain design reason" and "change the behaviour"; each behaviour change is its own later task. Fix the three "Excedes" misspellings (`editor-validation.ts:7,11,12`) together with the two tests that assert them. | as listed | M |
| A10 | done (#186) | **Retitle tests with provenance wording.** The clear cases: native 12, measured about 21, imported 4, shipped 2, reference 3; some titles fall in more than one group. The report's quirk-preservation list has 31 entries. Titles that use AS3 method names (`Setup`, `Run`; 85 titles in 50 files), "twips" and "constructor" are Flash vocabulary and deferred with D5. List: `tests-crawl.md` section 1. | `tests/`, `e2e/` | S |
| A11 | done (#182) | **Remove the two tests that need the original's tank catalog.** They read `SOAPTANK_BUILTIN_TANKS_FILE`; one compares the stored codes with the original's, which A2 changes. Replaced by tests that always run on the 75 checked-in codes. Documents that mention the variable: `README.md:44`, `docs/v2-plan.md:205,332,825`. | `tests/tank-code.test.ts`, `tests/roster-identity.test.ts` | XS |
| A12 | done (#185) | **Stop using the original's font names.** The layout data names "Accidental Presidency" (40), "GoldyRound_8pt_st" (75), "GoldyRound" (1) and "Billo" (7). No font file is shipped. The one demonstrated browser exposure is the win title: `win-panel.tsx:83` passes "Billo" to CSS. | `win-panel.tsx:83`, `win-geometry.json`, other layout data | S |
| A13 | done (#187) | **Fix the branding note.** The recorded image prompt says "inspired by an aquatic Flash arcade visual style", and line 34 says the recorded prompts were edited to remove other games' names. | `assets/branding/README.md:15,34` | XS |
| A14 | done (#187) | **Rewrite the documents.** About 75 lines of `docs/v2-plan.md` allude to the original, "classic" or the cleanup itself; the per-line list with a keep, reword or delete verdict is in `docs-public-crawl.md` section A; three of its verdicts are overruled in the audit README (plan lines 43 and 177–186, and the contributor-agreement deadline). Edit clauses, not whole lines: lines 845 and 847 also hold gameplay and tank-conversion decisions that must stay. Line 867 says no legal review was done; whether that sentence stays is the owner's call. Also `README.md:7`, `AGENTS.md:13`, `goals.markdown:3,10,12`, `docs/architecture.md:3,30`. | documents | M |
| A15 | done (#184, #187) | **Make the licensing text unambiguous.** `NOTICE.md:14` excludes from the license "the game rules rebuilt from the original's code, as implemented in `src/game/simulation` and `src/game/core`". It is unclear whether that excludes the files or only the rules they implement; the owner should say which. "No original artwork … is bundled" (`README.md:9`, `NOTICE.md:16`) sits beside data taken from the original's artwork (B7 to B9). Tailwind is listed as a runtime dependency but is a dev dependency; `allies.json` and packages bundled into the client (for example earcut, tiny-lru) are not listed. | `NOTICE.md`, `README.md` | S |

## B. Content copied from the original (kept by the plan)

| ID | State | What is copied | Where | Size to replace |
| --- | --- | --- | --- | --- |
| B1 | undecided (D2) | Part texts, word for word including the original's typos: 81 distinct flavor texts (1,275 words), plus `summary` and `damageText` fields. Asserted in `tests/catalog-descriptions.test.ts`. | `parts.json` | M |
| B2 | undecided (D2) | Screen text: tutorial, editor guide and dialogs; the win screen's 4 lines and its title (`win-geometry.json`, `win-panel.tsx:33`, asserted in tests); leftover developer placeholders "Blah blash…" (`creator-palette.json`) and "temporary text" (`hud-geometry.json`); two hard-coded wording substitutions in the tutorial renderer. | `creator-guide.json`, `creator-dialogs.json`, `tutorial-art.json`, others as listed | M |
| B3 | undecided (D2) | Names: 75 tank names (about 16 distinctive coinages) and 2 ally names; 93 part records with 85 distinct names (about 14 distinctive); achievement and enemy names such as "David and Goliath", "Pew Pew". | `tanks.json`, `allies.json`, `parts.json`, code | S |
| B4 | undecided (D2) | Tank names that match the titles of existing works ("Blade Runner", "Punisher", "Loki", "Insidious") and catchphrases in flavor text. Where the original's authors took them from is not established. | `tanks.json`, `parts.json` | XS |
| B5 | accepted for now (D3) | The 75 built-in tank designs and their stats. | `tanks.json` (374 KB) | L |
| B6 | accepted (plan) | Waves and enemy roster. The plan keeps them and `NOTICE.md` credits them. | `waves.json`, `roster.json` | M |
| B7 | accepted for now (D3) | Animation: the original animators' per-frame placements in six datasets (the largest is `mock-part-timelines.json`, 725 KB), plus the frame actions in `timeline-scripts.json`. | `src/game/data` | XL |
| B8 | deferred: names with D5, screens with plan workstreams A and E | Layouts taken from the original's coordinates. Vocabulary: Flash instance names (`*_mc`, `*_txt`; about 3,100 in data, over 300 in code), numeric symbol ids used as keys in simulation, core, UI and render code (`collision-sound.ts` is the densest). Screen content, replaced when the menus and editor are rebuilt: four per-font metric tables and 85 per-field `advances` maps (the renderer checks the per-field map first, `core/creator-palette.ts:181`), and 14 vector path entries (9 distinct outlines, simple rounded shapes) in `upgrade-screen.json`. | most of `src/game/data` | XL |
| B9 | accepted for now (D3) | The look of the stand-in artwork: the original's colours, highlight positions, glow settings and play-field size; each small shape is replaced by an ellipse fitted to the original part. The auditors expect someone who knows the game to recognise it. | `mock-part.ts:44,69`, `asset-pack.ts:166`, `symbol-view.ts`, `glow-filter.ts`, `mock-part-leaves.json` | XL (workstream J) |
| B10 | accepted (plan) | The rules, rebuilt from the decompiled code. | `src/game/simulation`, `src/game/core` | a rewrite |
| B11 | deferred (D4) | Test fixtures measured from the original: 19 JSON files (6,781,191 bytes), read by about 30 test files. Most are captures of the original game running in a Flash player; `bitmap-blur.json` is a standalone filter probe; `effect-clock.json` mixes measurements with an inventory of the original's classes. The cleanup renamed labels and dropped hashes; the measurement values compared before and after are unchanged. | `tests/fixtures` | M to shrink, L to replace |
| B12 | accepted | Sound: synthesized tones, no bundled samples. Carried over are the original's sound id numbers (561–568), volumes, fade lengths and a ten-voice limit. The melodies were not compared with the original's tracks. | `src/game/services` | XS |

## C. Outside the tree (owner only)

Counts are a snapshot of 2026-11-30.

| ID | State | Task |
| --- | --- | --- |
| C1 | accepted (D6) | `open-bubble-tank.vercel.app` is live with the title "Open Bubble Tank · Bubble Tanks 3", and the old repository's homepage field points to it. Left as it is. |
| C2 | open | **Make the old repository private and rename it.** It is public with about 180 branches, the tags `classic` and `classic-v1`, about 340 workflow runs and the full history. This stops further access through GitHub. It had no forks on the snapshot date; clones, archives and cached copies were not checked and cannot be recalled. |
| C3 | open | **Decide on PRs #167 and #168** (recreation history archives) before C2. |
| C4 | open | **Make `soaptank` private until the commit is checked.** It is public and empty. Its description says "for browser and phone" before phones are supported. |
| C5 | open | **Match the default branch.** `soaptank` defaults to `develop`; CI (`.github/workflows/ci.yml:6`), `README.md` and `docs/delivery.md` use `master`, so the full suite would not run on pushes. |
| C6 | open | **Make the squashed commit with a GitHub noreply author address.** |
| C7 | open | **Contributor agreement.** Choose the template before the first commit, because the text is part of it; add the text and a short explanation in `README.md`; set up CLA Assistant before the repository goes public. The committed text and the Gist that CLA Assistant shows must be identical. |

## H. Hygiene and dead code

| ID | State | Task | Size |
| --- | --- | --- | --- |
| H1 | done (#189) | **Rename the "mock" vocabulary.** In `src`: 25 code and style files contain it and 6 file names carry it (4 modules, 2 data files); 13 exported names and 10 CSS classes. Outside `src`: 9 test and tool file names and about 40 files that use the exported names. Also `AssetPack`/`AssetGate`, the footer `PLACEHOLDER ARTWORK` / `YOUR DEVICE` (`game-shell.tsx:638`), and the CI job "Rules, build and mock browser" (`docs/delivery.md:17` cites it; update the required check too if branch protection names it). Proposed names: `ui-render-crawl.md` section 4. | M |
| H2 | done (#185) | **Strip data nothing reads:** `isPO3` (8,286 entries), `leafSymbols`, `spreadMode`, `backgroundClipDepth`, the minimap `connector`, `staticIds` (referenced only in types). Delete `src/game/data/whip.json`. | S |
| H3 | deferred (D4) | **Shrink the fixtures.** `actor-clock-a.json` and `actor-clock-b.json` (3.4 MB) hold far more than their reader, `tests/actor-artwork-phase.test.ts` with its helper `tests/support/actor-clock-rows.mjs`, compares; the decoder walks `contract.poses` for every packed row and selects by label, tick, phase and name, so the fixture and the decoder must change together. Unread per file: the `design` blocks in `actor-point.json`, `world-layer.json`, `world-motion.json`; `sourceMatches`, `receiverMatches`, `parentMatches`; `inputs` in `field-setters.json`. Keep `wrappers` in `field-mask.json`, which `tests/display-mask.test.ts` reads. Leftover labels: "original", `*-glue`, `authored-1659…`. | M |
| H4 | deferred (D4) | **Tests that only check a fixture against itself:** 4 of the 5 declarations in `tests/effect-clock.test.ts`; the declarations at `tests/text-engine.test.ts:17` and `:33`, which are the two readers of `text-contact.json`. | S |
| H5 | open | **Modules only tests use:** `display-geometry.ts`, `static-text-geometry.ts`, `field-queries.ts`, `field-population.ts`, with their tests (about 1,300 lines). Decide: delete with their tests, or keep as engine building blocks. Fixtures stay under D4, and `script-bounds.json` is also read by `tests/field-display.test.ts` and `tests/script-twip-bounds.test.ts`, which test production code. Separately, `mine-timelines.ts` is a two-line alias of the production `ProjectileTimelines`; point `tests/seeker-mines.test.ts` at that and keep the test. | S |
| H6 | done (#188) | **Remove dead probes.** Twelve dataset values written by `tools/fixtures/browser.ts:93-129` that no spec reads; `ids` and `nativeErase` in `tools/fixtures/collapse.ts:249-250`; the loop at `glows.ts:138-143` that never matches; `worldGeneration` and `postCorner` in `screens.tsx:39,139`; `pauseAction` in `pause-flow.tsx:37`; the playthrough's `inputDigest` and `downGrades`. Screenshot files written to `test-results/` and never compared can go, except the two whose pixels feed assertions (`creator-validation.spec.ts:108`, `viewer-rejections.spec.ts:58`). Keep `e2e/audio-windows.spec.ts`: it decodes all eight sounds in a real audio context, which `tests/audio.test.ts` does not. | S |
| H7 | partly (#188): `MenuTarget.kind` removed | **Simplify shapes the removals left behind,** each a separate small change: `MenuTarget` (`menu-hit.ts:5`) keeps a `kind` field with one possible value; `AssetPack.part` reads a `frame` index although every frame list has one entry; exports only tests use (`beamWallDistance`, `validateBuild`, `mapPoint`, `massiveChargeFrame`, `viewerEditWarning`, `upgradeCardMatrix`, `CREATOR_AUTHOR`). `emptyInput` is used by tests and by 34 files under `tools/`, including the playthrough pilot, so it stays where both can import it. The target-lock hook (`core/target-lock.ts`, three calls in `world.ts`) is exercised by `tests/tactical-hud.test.ts:158`; decide whether it is a wanted extension point before removing it. | S |
| H8 | done (#187) | **Config, three separate fixes.** (1) The fixture port: `tools/visual-fixtures.ts:27` honours `SOAPTANK_FIXTURE_PORT`, but `playwright.config.ts:28`, 75 specs and the server's ready message hard-code 3102; either wire the variable through all of them or remove it from the server and `README.md:42`. (2) `.gitignore`: the `*.swf` rule and the exception for a `.env.example` that does not exist. (3) `docs/v2-plan.md:283` says the game "opens straight into the game", but a Play screen comes first. | S |
| H9 | mostly done (#185) | **Player wording left from the old loader and online services:** "Online sharing is offline", "Playing as Guest", "Everything plays offline", "This code uses the tank code format."; the default author "Soap Tank" for player-made tanks (`creator-save-dialog.tsx:83`). "Unable to prepare the artwork." is a reachable error of the current loader: reword it, keep the feedback. Decide whether the menu label `OPEN · 0.1` stays. | S |

## G. Gates before the new repository goes public

| ID | Gate | Evidence so far |
| --- | --- | --- |
| G1 | `bun run format:check`, `bun run check` and the full browser suite (`bun run test:e2e`) pass **on the squashed commit**. | None for that commit; it does not exist yet. On PR #182: the full browser suite (150 tests) passed locally on its first commit `a16cb42`; on its head `e502b98` the format check and rule tests passed locally and the pull-request workflow ran the quick browser check. |
| G2 | Someone plays the game from menu to win screen in a browser and records it. | No session recorded. |
| G3 | A case-insensitive search for `bubble[-_ ]?tanks?`, `bt3`, `hero[-_ ]?interactive` and `armor[-_ ]?games` finds only the allowed places: the credit in `NOTICE.md`, the exclusion note in `README.md`, and whatever kept data D2 leaves. The search must also cover **decrypted tank codes and text stored one letter at a time**; a plain text search missed A2. | At `ce9eecb`: `NOTICE.md`, `README.md`, `tanks.json`, `allies.json`, `parts.json`, `upgrade-screen.json`, plus the tank codes. |
| G4 | `LICENSE` is the unmodified AGPL-3.0 text. | Byte-identical to an archived copy of the published text. |
| G5 | Dependency licenses are compatible. | All 124 lockfile entries resolved from the package registry, none unknown; assessed from registry metadata, not from each package's files. See `v2-cleanup-audit/licenses.tsv`. |
| G6 | CLA Assistant is active (C7). | Not set up. |

## Not covered by the audit

- Code bodies in `src/game/simulation` and `src/game/core` were read in full for about 11 files; the rest were covered through comments, string literals and targeted searches.
- The decrypted part rows inside the tank codes; only the header fields were read by the audit. (The review of PR #182 compared all 75 codes in full.)
- The game was not run, so nothing here is confirmed on screen.
- Vercel project settings and preview addresses, the domain registrar, and search-engine or archive copies of the old site and repository.
- Whether any kept name or content is a legal problem.
