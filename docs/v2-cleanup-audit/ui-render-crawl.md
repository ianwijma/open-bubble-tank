# UI, render, assets and services crawl (branch `v2`, commit ce9eecb)

Scope: every file in `src/app` (4, including `globals.css` and `icon.svg`), `src/components` (43), `src/game/render` (20), `src/game/assets` (17), `src/game/services` (10), plus `assets/branding/*`. All TS/TSX files were read in full. `globals.css` (2144 lines) was scanned for comments, `content:`, `url(`, `@import`, `@font-face`, `font-family` and the class vocabulary, not read line by line. Data JSON under `src/game/data` is outside this slice; it was only sampled where a component in this slice renders it, to judge what the player sees.

Severity key: **S1** = original's identity or the original's own content reaches the player or the published repo; **S2** = original's look, wording or format reproduced; **S3** = dead promises, two-mode leftovers, wording; **S4** = internal naming and provenance comments.

---

## 1. Everything a player can see or hear

### 1a. Flagged strings (ranked)

| Sev | File:line | String | Why |
|---|---|---|---|
| **S1 (new)** | `src/components/tank-viewer.tsx:557`, `src/components/upgrade-panel.tsx:263` | `` `By ${selected.author}` ``, `` `by ${tank.author}` `` | Built-in tanks in `src/game/data/tanks.json` have `"author":"Hero Interactive"` ×72 and `"author":"Jason"` ×3. The player sees **"By Hero Interactive"** in the tank viewer detail pane and **"by Hero Interactive"** on every upgrade card. Sort-by-author (`tank-viewer-sort.tsx:10`) also sorts on it. The data lives outside this slice; the fix is a data change. |
| **S1 (new)** | `src/components/tank-viewer.tsx:558`, `upgrade-panel` | `` `Tank ID: ${selected.id}` `` | Shows the original's tank IDs (`A1000034`-style placeholders in `tank-viewer.json`; built-in IDs in `tanks.json`). Check against the data crawl. |
| **S1 (new)** | `src/components/tank-viewer.tsx:274`, `src/components/creator-save-dialog.tsx:124`, `tank-code-dialog.tsx:22` | Copy code / share code | Copying a built-in tank exports an original-format code whose plain text carries `Hero Interactive` as author (see section 6). |
| S2 (new) | `src/components/win-panel.tsx:33` | `You've Proven Yourself The Greatest!` (dialog title) plus `WIN_SCREEN.pieces[].text` rendered at `win-panel.tsx:72-89`: `But wait!  The game isn't over!  It never is!`, `You can continue playing for as long as you'd like and\nstill see all new tanks that you've never seen before!`, `Or You can head back to the Main Menu` | The original's win-screen copy, word for word (from `win-geometry.json`). Buttons `Continue Your Game` and `Main Menu` (`win-panel.tsx:39`). |
| S2 (new) | `src/game/render/field-captions.ts:42-46` | Draws `TUTORIAL.stages[].texts`: `Use asd keys to move` (patched to `Use WASD`), `Use your mouse to aim,`, `hold to shoot.` (patched to `hold LMB to shoot.`), `Try moving outside`, `You have jumped to`, `a new bubblefield!`, `Taking damage will`, `reduce your life total.`, `Collecting bubbles`, `will replenish lost life.`, `This brings up a`, `menu full of options.` | The original's tutorial wording, from `tutorial-art.json`. The `.replace()` patches are themselves fidelity shims. |
| S2 (new) | `src/components/creator-guide.tsx:56,59` | Renders `CREATOR_GUIDE.frames[].text` and art: `Welcome to\nthe Tank \nEditor/Creator!`, `You can switch between section tabs…`, `Drag a tank part from this box onto the stage…`, `…symmetric mode on and off for easy editting.` | The original's creator tutorial, typo included. |
| S2 (new) | `src/components/creator-save-dialog.tsx:65-72` (button `field.initialText`) and `:240-298` | Visible labels from `creator-dialogs.json`: `Are you sure you want to exit without saving?`, `Continue without saving`, `Cancel`, `Continue`, `Type your name...`, **`Share it online!`**, `Return to Editing`, `Exit the Tank Editor`, `Copy Code to Clipboard`, `Error Message Here`; alert placeholder `This is the alert text` (`creator-alert.tsx:101`) | The original's dialog wording. `Share it online!` promises a removed feature (below). |
| S3 (new) | `src/components/creator-save-dialog.tsx:177-189,311` | `share_btn` → aria `Share tank online` → `community.publish` → error frame `Community tank sharing is not connected.` | A visible button for an online feature that does not exist. |
| S3 (new) | `src/components/tank-viewer.tsx:636-637,649,283-290` | `Search for tanks online`, `Enter tank ID` → `community.search` → message `Community tank search is not connected.` | Two visible toolbar buttons (artwork from `tank-viewer.json`) for removed online features. |
| S3 (new) | `src/components/tank-viewer.tsx:716,725` | `View built-in and saved tanks. Online sharing is offline. Search through your locally stored tanks here.` / `…\nOnline sharing is offline.` | Explains a feature that was removed. |
| S3 (new) | `src/components/main-menu.tsx:157` | `× Playing as Guest` | Implies an account or login, the original sponsor's login model. Nothing in V2 provides one yet. |
| S3 (new) | `src/components/tank-code-dialog.tsx:43` | `This code uses the tank code format.` | Tautology left after removing the original game's name. |
| S3 (new) | `src/components/creator-save-dialog.tsx:83` | `authorName = 'Soap Tank'` | Default author for every player-made tank is the game's own name. History shows it was `'BubbleTanks3'` before the rename. It should be the player's name or the `Type your name...` prompt. |
| S3 (known) | `src/components/game-shell.tsx:638` | `{pack ? 'PLACEHOLDER ARTWORK' : 'YOUR DEVICE'}` | Two-mode leftover. |
| S3 (new) | `src/components/game-shell.tsx:651-652` | `Soap Tank is a free, open-source arena shooter where every tank is built from bubbles. The artwork is a placeholder until the game's own artwork is ready.` | Placeholder wording. |
| S3 (new) | `src/components/asset-gate.tsx:22`; `src/game/assets/asset-pack.ts:200` | `Unable to prepare the artwork.`; progress label `Drawing bubbles` | Leftover from the asset gate (the loader that once asked for the SWF). It is now only a Play screen. |
| S3 (new) | `src/components/game-shell.tsx:626` | `Everything plays offline.` | Only makes sense next to the removed online sources. |
| S3 (new) | `src/components/tank-viewer.tsx:613-619` | Hidden toolbar pieces `btnLoadCurrentProfile_mc`, `btnMyAvatar_mc`, `btnCreateATank_mc` | The original's controls, filtered out at runtime but still present in the data. |
| S3 (new) | `src/components/win-panel.tsx:7` | comment: `the retired Parts Pack Manager promotion intentionally omitted` | Names the original's promotion. Not visible. |
| S4 | `src/components/tank-viewer.tsx:691` | `txtBBL_txt: '100'` | Hard-coded bubble value in the current-points widget. |

### 1b. Complete list of hard-coded user-visible strings in the slice

Notation: [V] visible text, [A] aria-label or role text, [T] title tooltip, [P] placeholder, [E] error or alert, [H] hover caption.

**`src/app/layout.tsx`**: [V] title `Soap Tank`; meta description `Build a tank out of bubbles. Fight everyone else's.`

**`asset-gate.tsx`**: [V] `soap tank` (BubbleText), `ARENA SHOOTER`, `Build a tank out of bubbles.`, `Play →`, `{n}%`, label from `AssetPack.mock` progress (`Drawing bubbles`); [A] `Loading progress`; [E] `Unable to prepare the artwork.`

**`game-shell.tsx`**: [A] `Soap Tank home`; [V] `SOAP TANK`, `AN ARENA SHOOTER MADE OF BUBBLES`; [A] `Enlarge game` / `Actual size`; [T] `Toggle actual size`; [V] `FIT` / `1×`; [A] `Exit fullscreen` / `Enter fullscreen`; [T] `Fullscreen`; [V] default tank name `My Enemy Tank` (317, 405); dialog `Choose your tanks`, `Explore an endless world of bubblefields with the built-in tank collection.`, `Built-in tanks`, `43 built-in enemies`, `My enemy tanks`, `{n} saved`, `Use saved avatars from previous game`, `Everything plays offline.`, `PLAY →`; footer `PLACEHOLDER ARTWORK` / `YOUR DEVICE`, `W A S D move · mouse aim & fire · SPACE secondary · P / ESC pause`, `LOCAL SAVING UNAVAILABLE` / `LOCAL SAVE`; `About Soap Tank` plus the about paragraph.

**`main-menu.tsx`**: [A] `Play`, `Settings`, `My tanks`, `Enemy tank creator`; [H] `Play / Tutorial`, `Settings`, `My tanks`, `Enemy Tank Creator`; [V] `× Playing as Guest`, `OPEN · 0.1`, `soap tank`; [E] `Menu artwork could not start.`

**`game-hud.tsx`**: [A] `Pause game`, `Field guide`, `Tank health`, `Field readouts`; sr text `{name}: {life} of {max} health. {n} Bubbles left.`, `Allies: n. Enemy health readouts: n. Off-screen enemies on radar: n.`

**`world-map.tsx`**: [A] `Change map size`; [T] `Map: {mode}. Click to cycle compact, large, and hidden.`; sr `Map: … Position (c, r). n fields, n traveled paths.`

**`edit-tank-control.tsx`**: [A] `Edit your tank`. **`render/edit-slider-view.ts:22`**: [V] `E` / `EDIT YOUR TANK`.

**`game-panels.tsx`**: dialog `Secondary weapon help`; [V] `You have a secondary weapon on your current tank! (Secondary weapons are used by pressing the spacebar)`; [A] `Close secondary weapon help`; [V] `Close`; dialog `Edit your tank?`; [V] `Are you sure you want to edit your tank?`, `Your bubble total will restart at the last upgrade point.`, `YES`, `NO`.

**`pause-panel.tsx`**: [A] `PLAY`, `Main menu`, `Tank info`, `Settings`; [H] `Continue Playing`, `Quit Playing`, `Tank Information`, `Settings`; dialog `Settings` / `Tank information` / `Paused`; [V] `paused`; plus `PAUSE.root` glyphs from `hud-geometry.json` (font `Accidental Presidency`).

**`tank-info-panel.tsx`**: dialog `Tank information`; [V] `tank information`, `Class`, `Speed`, `Armor`, glyphs `□ ➜ ⬟`, `Primary/Secondary/Passive Weapons:`, `BACK`; [A] `BACK`; sr `dt/dd` from `tankInfoFields` (core).

**`tank-portrait.tsx`**: [A] `{name} current appearance`; [E] `Tank preview could not start.`

**`settings-panel.tsx`**: [A] `{n} FPS`, `Change {key} key`, `HotKey Options`, `Back to settings`, `DONE`; [V] `HotKey Options`, `BACK`, `Hotkeys`, `settings`, `Camera zoom`, `{n}%`, `Farther`, `Closer`, `Reset to 100%`, `Restore defaults`; dialog `Settings`. It also renders `SETTING_ROWS` labels (core) and `p.label.text` from `settings-geometry.json` (`Efficiency Mode (Slow Computers)`, `Game Speed:`, `Graphics:`, `Save Settings`, `Select box, then press key`, `Change Lock:` …).

**`upgrade-panel.tsx`**: dialog `Upgrade your tank`; [A] `Edit Your Current Tank`, `Choose {name}`, `Edit {name}`, `{name} animated tank preview`; sr `Loading tanks`; [V] `by {author}`, `Class: n`, `Primary: …`, `Secondary: …`, `Passive: …`. **`upgrade-artwork.ts:75`**: [E] `Unable to render upgrade previews.`

**`win-panel.tsx`**: see 1a.

**`tank-library.tsx`**: [A] `Back to main menu`, `Import tank design`; [V] `MY TANKS`, `PASTE CODE`, `IMPORT FILE`, `Avatar` / `Enemy · Class n`, `Edit`, `JSON`, `Code`, `Delete`, `Confirm delete`, `A world of your own.`, `Create an enemy tank from the main menu, or save your own avatar as you grow.`, `BACK TO MENU`; [E] `Choose a tank file under 200 KB.`, `Cannot import tank.`

**`tank-preview.tsx`**: alt `{name} tank`.

**`tank-code-dialog.tsx`**: dialog `Share tank code` / `Import tank code`; [V] `This code uses the tank code format.` / `Paste a tank code to add it to your local library.`, `Back`, `COPIED` / `COPY CODE`, `READING…` / `IMPORT`; [A] `Tank code`; [P] `Paste tank code…`; [E] `Select and copy the code from the box.`, `Unable to import this tank.`

**`services/tank-code.ts`** [E]: `Paste a complete tank code.`, `This tank code has invalid padding.`, `…an invalid header.`, `…an invalid part.`, `This tank code contains unsupported parts or invalid values.`, `Cannot encode an invalid tank.`, `Tank codes cannot contain commas, semicolons, pipes, or tildes in names.`

**`services/profile.ts`** [E]: `This file does not contain a valid local tank design.`; achievement name `Tank Creator`; export filename `{name}.json`.

**`services/extensions.ts`** [E]: `Community tank search is not connected.`, `Community tank sharing is not connected.`, `Community ratings is not connected.`

**`tank-creator.tsx`**: [A] `Symmetric Mode`, `Load a Tank...`, `SAVE`, `Exit tank creator`, `Delete selected part`, `To front`, `To back`, `Align to Center`, `Move selection left/right`, `Part scale`, `Part rotation`, `Undo`, `Drag {part} into design` / `Choose a part`, the long `Tank design area. Choose a palette row…` label; [V] `Class n`, `Max Class: n`, `Complexity`, `GP: n`, `Max GP: n`; sr `Selected parts (n)`; [E] `Animated artwork could not start: …` / `WebGL unavailable`; alert text from `CREATOR_EDIT_ERRORS` and `creatorSavePrerequisite` (simulation and core, not read).

**`creator-save-dialog.tsx`**: dialog `Exit tank creator?` / `Save your tank` / `Tank saved` / `Tank submission error`; [A] `Saved tank code`, `Author name`, `Tank name`, `Cancel`, `Exit without saving` / `Exit creator`, `Continue`, `Return to editing`, `Share tank online`, `Copy tank code`; status `Tank code copied.`, `Select and copy the code from the box.`, `Unable to encode this tank.`; [E] `Community tank sharing is not connected.`; prompt `Type your name...`; plus the data labels in 1a.

**`creator-alert.tsx`**: [A] `Tank creator error`, `Dismiss creator error`; `This is the alert text` initial field.

**`creator-guide.tsx`**: [A] `Tank creator guide`, `Previous creator guide page`, `Next creator guide page`; data text in 1a.

**`creator-stats.tsx`**: [A] `Tank statistics`; [V] `Speed:`, ` {n}%`, `Primary Weapons:` / `Secondary Weapons:` / `Behavior Weapons:`, `Passive Weapons:`.

**`creator-enemy-stats.tsx`**: [A] `Tank statistics` / `Enemy Info`, `Enemy statistics`, `Use Suggested Settings`, `Enemy life`, `Enemy reward`, `Enemy speed` (+ ` slider`), `Replace manual enemy statistics`, `Yes, use suggested settings`, `No, keep manual settings`; data text `Using suggested settings will wipe current settings.`, `yes`, `no`.

**`creator-palette.tsx`**: [V] `Click and Drag Object`, `???`, `?`, `•••`; [A] `Part categories`, tab labels (core), `Parts palette`, `{part}, unlocks at level n`, `Place {part}`, `Scroll parts`, `Scroll parts up` / `down`.

**`creator-part-details.tsx`**: [A] `{part} details`. **`creator-selection-info.tsx`**: [A] `Info for {part}`, `{part} selection info`.

**`tank-viewer.tsx`**: [A] `Load {name}`, `Details for` / `Copy code for` / `Delete` / `Save locally {name}`, `Return to small view`, `First page`, `Previous page`, `Next page`, `Return to Tank Creator`, `Search for tanks online`, `Enter tank ID`, `View tank from code`, `View local tanks`, `Tank viewer guide`, `Previous guide page` / `Next guide page`, `Delete {name}?` / `Load {name}?`, `Yes`, `No`, `Enter tank code`, `Tank code`, `Back`, `Submit tank code`, `Tank viewer message`, `Dismiss message`, `{name} animated tank preview`; [H] `Select this tank`; [V] `Loading Tanks...`, `Class: n`, `By {author}`, `Tank ID: {id}`, `Health: n`, `Bubbles Returned: n`, `Speed: n`, `Difficulty Rating: n`, `Tank: n out of: n`, `Page: n out of: n`, `100`, `Welcome to the Tank Viewer Screen!`, `View built-in and saved tanks.\nOnline sharing is offline.`; [P] `Enter Code Here`; [E] `Unable to copy this tank.`, `Community tank search is not connected.`, `Load an avatar/enemy tank.`, `The tank(s) you've requested could not be loaded.`

**`tank-viewer-art.tsx`**: [E] `Unable to render tank previews.`; unset fields fall back to `f.initialText` from `tank-viewer.json`, which includes `Please Enter Tank  Code Below`, `Search for a tank is what i lets you do`, `Retrieving Tanks`, `by Tomas`, `Physter`, `My Tank Name`, `TankID: A1000034`. Which of these appear depends on the frame. Check them in the browser.

**`tank-viewer-sort.tsx`**: [H] `Sort your list of tanks by...`; [A] `Sort tanks`, `Sort by name/author/class/gun points/bubble points`.

**`tank-viewer-statistics.tsx`**: [A] `Tank equipment details`; [H] `All the detailed information for the tank`.

**`viewer-rejections.tsx`**: [A] `You Cannot Select This Tank: {message}`.

**`game-viewport.tsx`**: [A] `Soap Tank. WASD to move, mouse to aim and fire, Space for secondary weapons, P or Escape to pause.`; [E] `Graphics could not start: …`, `This game needs a browser with WebGL enabled.`

**`render/hud-view.ts`**: [V] `{n} Bubbles left`, `2nd`, tank name. **`render/field-captions.ts`**: [V] `SOAP TANK` logo plus the tutorial lines.

**`ui.tsx`**: [A] `Close`.

---

## 2. Sound and music

- `src/game/services/mock-audio.ts` (46 lines) synthesises every sound as a 22.05 kHz mono 16-bit PCM WAV `Blob`. No files, no network, no audio library.
  - Effects: one decaying sine sweep (`pitch * (1 - 0.35*t/duration)`) with a 5 ms attack. Pitches by id: `561:220, 562:660, 563:110, 564:80, 565:65, 566:90` Hz. Durations: 0.09 s, or 0.25 s for 565 and 566.
  - Music: 8 s loops stepping through 16 slots at 0.5 s each, alternating with rests. Menu (568): A3 C4 D4 C4 G3 A3 F3 G3 (`220, 261.63, 293.66, 261.63, 196, 220, 174.61, 196`). Game (567): the same contour one octave lower (`110, 130.81, 146.83, 130.81, 98, 110, 87.31, 98`). Very quiet (amplitude 0.035).
  - Verdict: generic tones and a simple minor-pentatonic figure. I found nothing here that copies the original's melodies or samples. I could not compare against the original tracks, but a four-note up-and-down sine figure is not a transcription.
- `src/game/services/audio.ts`: `SOUND_IDS = { shoot: 561, collect: 562, hit: 563, hurt: 564, pop: 566, death: 565 }`, music `568` = menu and `567` = game (`:106`). These ids look like the original's sound character IDs, kept as keys (S4). Behaviour copies the original's music player: per-voice volumes `562→0.6`, `564→0.9`, music at 0.8, a 40-frame fade-out and 20-frame fade-in counted in game frames (`:84,110`), restart on completion instead of native looping (comments `:54-55` "The music player receives SOUND_COMPLETE and starts the same Sound again. Native looping would bypass its volume write during an active transition."), and a 10-channel cap (`:34`). These are timing tables from the original, not audio content.
- No track or sound names from the original appear. Names in use: `shoot`, `collect`, `hit`, `hurt`, `pop`, `death`, `menu`, `game`.
- `tools/fixtures/audio-windows.ts` (outside the slice) only decodes these synthesised blobs. It is not a sound-window table.

---

## 3. Stand-in artwork: how it is drawn and how recognisable it is

**Pipeline.** `AssetPack.mock()` (`src/game/assets/asset-pack.ts:166-203`):
1. Loads `pack.sprites` and `pack.shapes` from `src/game/data/mock-part-timelines.json` (725 KB) and `attachment-geometry.json`. These are **the original's display lists**: sprite ids, frame counts, per-frame placements with depth, `charId`, matrix in twips, colour transforms, `clipDepth` masks, blend modes, `cacheAsBitmap` and glow filters (types at `asset-pack.ts:48-82`). Frame actions come from `timeline-scripts.json` through `art-clip.ts:3-4` and `clip-timeline.ts`: `stop`, `jump`, `random-jump`, `random-branch`, `y-branch`. That is a re-implementation of the original's frame scripts.
2. Replaces each leaf shape with a procedural raster from `mockPartLeaf` (`mock-part.ts:137`). The raster paints ellipses from `src/game/data/mock-part-leaves.json`: per-leaf circle geometry, `colors {base, light, spot}`, `rim`, and **glints with `role: "spot" | "light"`**. The comment at `mock-part.ts:69` reads "Area/covariance ellipses approximate each visible glint". In other words, the glint ellipses were fitted to the original leaf artwork.
3. Weapons without timelines use `mockPart` → `paintWeapon` with layouts from `part-geometry.json` (`symbol`, `frame`, `bubbles[] {leaf, matrix, x, y, rx, ry, tint, alpha}`). These are the original's per-weapon bubble compositions (`mock-part.ts:44` "Frozen authored layout facts").
4. Bodies (`id < 2000`) use the same timelines. The plain fallback `bubble()` (`mock-part.ts:95-129`) is genuinely the project's own drawing: a cyan radial gradient (`rgba(15,140,190,.65)`), a `#e1fbff` rim and fixed glint offsets. Its radius table `[7, 12.6, 22.5, 28.75, 39]` (`:84`) and the five-bubble cluster for 1500-series bodies reproduce the original's sizes, because class measurement counts body pixels (`class-measurement.ts`).
5. Rendering goes through `render/symbol-view.ts`, which replays the original display list with the original colour transforms, blend modes (`erase`, `add`, `multiply`, `screen`, LAYER isolation) and `GlowFilter` (`render/glow-filter.ts`, "Authored glow filter composition", per-pass 8-bit floor, a bit-exact replica of the original runtime's glow).
6. Projectiles: `projectile-geometry.ts` walks the original projectile display lists from `projectile-geometry.json` (sprites plus leaf shapes with `fill`, `line`, `endFill`, `endLine` RGBA, morph `ratio`, masks). `mock-projectile.ts` turns each leaf into an ellipse inscribed in its bounds, **painted with the original leaf's fill and line colours** (`:143` fallbacks `0xc88943` / `0xe9b92d` when a leaf has none) plus fixed glints.
7. Field: `pixi-renderer.ts:109-126` draws a circle of radius **423.75** (the original field radius) with gradient `#0ba5b5 → #084366` and a pale rim. Main background: `main-background-view.ts` builds the gradient from stops and matrix in `main-background.json`, plus white particle layers at alpha 0.5, a `setPixel32` replica (`:45`).
8. HUD, minimap, tactical HUD, pickups, effects and status are simple project-drawn primitives (white translucent rounded rects, circles, stars, rings). They are positioned on the original's layout coordinates (`HUD.life`, `MINIMAP.modes`, the original HUD bar geometry `-17.7, 0, 524.2, 41`).
9. UI chrome: `CreatorPrimitives` (`creator-controls.tsx:13-140`) draws rects, arrows, warning triangles and checked boxes from `creator-*.json`, `tank-viewer.json`, `upgrade-screen.json` and `settings-geometry.json`. These are simplified bounding boxes of the original UI shapes, with original colours, matrices, z-order and text positions. `upgrade-screen.json` still holds 14 real vector `d` paths at twip precision (for example `M249.85 -9.15 Q255.05 -9.15 258.85 -6.65 …`). The hand-written icon path `creator-selection-info.tsx:46-53` (`viewBox 0 0 14.05 15`, `M7.5 7.05H2v5.5h5.5V7.05`) has 0.05 px, that is twip, coordinates, which suggests it was traced from the original info icon.

**Symbol IDs used as keys in this slice (S4, but they tie code to the SWF):** viewer `1115, 1116, 1129, 1137, 1169, 1173, 1176, 1218, 1221, 1222, 1224, 1225, 1258, 1386, 1390, 1403, 1412, 1413, 1431` (`tank-viewer*.tsx`); settings `608, 619, 626-633` (`settings-panel.tsx:281,293`); creator art ids `894` and `913` (`creator-enemy-stats.tsx:186,312-319`); effects `2175` and `1723` (`combat-effects-view.ts:88,107`); pickups `1820` and `1817` with scales `2.2500152587890625` and `1.6759185791015625` (`pixi-renderer.ts:340-344`); field clips `1551` and `117` (comments in `field-*-view.ts`, `effect-projection.ts`); `helper23` (`asset-pack.ts:522-523`); `infectedbubblepop_398` (`asset-pack.ts:502`, an original symbol name); part ids `2013→5003` and `5005`; sound ids 561-568.

**How recognisable.** Anyone who knows the original will recognise it quickly. Silhouettes and composition (every part's sub-bubble layout and matrices), colour palette (leaf base, light and spot colours, projectile fills), animation (timelines, frame scripts, random branches), glow and blend effects, field size and gradient direction, and UI layouts with the original wording are all carried over. Only the per-leaf pixel art is replaced by ellipses with radial gradients and fitted glints. The result is a lower-detail rendition of the same game, not a different look. The code that decides this: `asset-pack.ts:166-203`, `mock-part.ts:44-78,137-158`, `projectile-geometry.ts:140-262`, `mock-projectile.ts:81-205`, `symbol-view.ts:105-156`, `glow-filter.ts`, `pixi-renderer.ts:109-126`.

**Icon and branding.**
- `src/app/icon.svg`: three stroked circles (`#a2d8e3`) on a `#0b2029` rounded square. It is the project's own design and generic.
- `assets/branding/soaptank-icon*.png`: a translucent blue bubble body, three lower lobes and a gold cannon pointing up and to the right, on deep navy. It is AI-generated and not copied, but it is the original's signature palette (blue bubble tank, gold gun).
- `assets/branding/README.md`:
  - line 15: "inspired by an aquatic **Flash arcade visual style**", a stylistic pointer at the original.
  - line 19: "Original project branding artwork, not copied game sprites."
  - line 34: "The prompts are recorded as used, except that names of other projects and games are reworded as plain descriptions." This admits that the real prompt named another game. The published prompt is therefore not the prompt as used, and the line draws attention to the omission.
  - line 3: "They are not taken from the original game."
  - line 8: "All three are kept as Soap Tank artwork until the artwork overhaul."

---

## 4. `mock` / mode vocabulary inventory

### 4a. Counts per file (case-insensitive `mock`)

| File | Count | Kinds |
|---|---|---|
| `render/hud-view.ts` | 26 | identifiers `mockLife`, `mockFire`, `mockLifeArt`, `mockFireArt`, `mockLabels`, `mockLabel`, `drawMock` (private) |
| `app/globals.css` | 18 | CSS classes `.mock-lettering`, `.mock-option`, `.mock-key`, `.mock-action`, `.settings-mock-title`, `.settings-mock-copy`, `.creator-mock-handle`, `.creator-mock-preview-border`, `.creator-mock-row-border`, `.creator-mock-row-paint` |
| `render/pixi-renderer.ts` | 13 | `mockShots`, `mockPickups` (private), import `drawMockProjectile` |
| `assets/asset-pack.ts` | 13 | **`AssetPack.mock()`** (exported static), imports `mockPart*`, `mockProjectile*`, `mockPartTimelines`, data file `mock-part-timelines.json` |
| `assets/projectile-geometry.ts` | 9 | **exported** `MockProjectileMask`, `MockProjectileShape`, `mockProjectileShapes` |
| `assets/mock-projectile.ts` | 9 | filename; **exported** `MockProjectilePolygon`, `mockProjectilePolygons`, `mockProjectileHit` |
| `assets/mock-part.ts` | 9 | filename; **exported** `mockPart`, `mockPartLeaf`, `mockPartLeafHit`, `mockPartLayout`; type `MockPartLayout`; data files `mock-part-leaves.json` and `part-geometry.json` |
| `render/combat-effects-view.ts` | 8 | `mockNodes`, `mockActive` |
| `render/tank-view.ts` | 5 | `mockStatus` |
| `components/settings-panel.tsx` | 5 | CSS classes `mock-option`, `mock-key`, `mock-action`, `settings-mock-title`, `settings-mock-copy` |
| `render/mock-projectile-view.ts` | 3 | filename; **exported** `drawMockProjectile` |
| `components/creator-palette.tsx` | 3 | CSS `creator-mock-preview-border`, `creator-mock-row-border`, `creator-mock-row-paint` |
| `services/audio.ts` | 2 | import `mockAudio` |
| `render/tactical-hud-view.ts`, `render/minimap-view.ts` | 2 each | `drawMock` (private) |
| `components/tank-info-panel.tsx` | 2 | component `MockInfoPiece` (local) |
| `components/main-menu.tsx` | 2 | import `mockMenuTarget` (defined in `src/game/core/menu-hit.ts:20`) |
| `services/mock-audio.ts` | 1 (+ filename) | **exported** `mockAudio` |
| `assets/projectile-bounds.ts` | 1 | **exported** `mockProjectileBounds` |
| `components/ui.tsx` | 1 | CSS `mock-lettering` (on every `BubbleText`) |
| `components/creator-controls.tsx` | 1 | CSS `creator-mock-handle` |
| `components/asset-gate.tsx` | 1 | `AssetPack.mock(` |

No UI string contains "mock".

Exported names used outside the slice, so a rename touches other directories:
- `mockProjectileHit`: `src/game/simulation/world.ts:83,393`.
- `mockMenuTarget`: defined in `src/game/core/menu-hit.ts`.
- `tests/`: `audio`, `projectile-geometry`, `mock-projectile`, `menu-hit`, `mock-part-animation`, `actor-artwork-*`, `mounted-art`, …
- `e2e/`: `mock-parts`, `mock-part-motion`, `part-snapshots`, `projectile-*`, `creator-part-details`, `pause-layout`.
- `tools/`: `visual-fixtures.ts`, `fixtures/mock-parts.ts`, `fixtures/mock-assets.ts`, `fixtures/audio-windows.ts`, `fixtures/browser.ts`.
- `AssetPack`: ~40 test and fixture files plus `src/game/core/actor-artwork.ts`.

### 4b. Other mode words

| Word | Where | Kind |
|---|---|---|
| `AssetPack` / `asset-pack` | 53 hits across the slice (type imports in nearly every component) | exported class and filename |
| `AssetGate` / `asset-gate` | `asset-gate.tsx` (component, class), `game-shell.tsx:14,376` | exported component, CSS `.asset-gate`, `.asset-panel`, `.asset-progress` (`globals.css:283-388`) |
| `native` | `edit-tank-control.tsx:5` "transparent native button"; `audio.ts:55` "Native looping"; `nativeEvent` (React API) ×5 | comments and API. No mode meaning is left. |
| `placeholder` | `game-shell.tsx:638,652` (UI); `tank-code-dialog.tsx:52`, `tank-viewer.tsx:790`, `globals.css:2118` (HTML attribute) | 2 UI strings |
| `stand-in` | `services/win-screen.ts:99` "Stand-in shade behind the win screen" | comment |
| `authored` | 73 hits in 17 files: comments, plus CSS classes `.authored-settings`, `.authored-option`, `.authored-key`, `.authored-action` (`settings-panel.tsx`, `globals.css:1647-1770`) | comments and CSS |
| `procedural` | `mock-part.ts`, `asset-pack.ts:170,213`, `combat-effects-view.ts:76`, `field-under-avatar-view.ts:23`, `mock-projectile.ts:42,80` | comments and a local variable |
| `swf`, `pack.mode`, `classic`, `shipped` | 0 | none |

### 4c. Proposed replacement vocabulary

| Now | Replace with | Notes |
|---|---|---|
| `mock` (artwork) | `drawn` / `procedural` → prefer plain domain names | `mockPart` → `drawPart` or `partRaster`; `mockPartLeaf` → `leafRaster`; `mockPartLeafHit` → `leafContact`; `mockPartLayout` → `weaponLayout`; files `assets/mock-part.ts` → `assets/part-art.ts`, `assets/mock-projectile.ts` → `assets/projectile-art.ts`, `render/mock-projectile-view.ts` → `render/projectile-view.ts` |
| `MockProjectile{Polygon,Shape,Mask}`, `mockProjectile{Polygons,Shapes,Hit,Bounds}`, `drawMockProjectile` | `Projectile{Polygon,Shape,Mask}`, `projectile{Polygons,Shapes,Contact,FallbackBounds}`, `drawProjectile` | |
| `mockAudio`, `services/mock-audio.ts` | `synthSound`, `services/synth.ts` | |
| `AssetPack`, `AssetPack.mock()` | `Artwork` (or `ArtLibrary`), `Artwork.build()` | wide rename, mostly type-only imports |
| `AssetGate`, `.asset-gate`, `.asset-panel`, `.asset-progress` | `StartScreen`, `.start-screen`, `.start-panel`, `.start-progress` | |
| `drawMock`, `mockLife`, `mockFire`, `mockShots`, `mockPickups`, `mockNodes`, `mockStatus`, `MockInfoPiece` | `draw`, `lifeBar`, `fireBar`, `shotLayers`, `pickupNodes`, `effectNodes`, `statusMark`, `InfoPiece` | private names |
| CSS `mock-lettering`, `mock-option`, `mock-key`, `mock-action`, `settings-mock-*`, `creator-mock-*` | `bubble-lettering`, `settings-option`, `settings-key`, `settings-action`, `settings-title`, `settings-copy`, `creator-handle`, `creator-preview-border`, `creator-row-border`, `creator-row-paint` | `e2e/` selectors may depend on these |
| `authored-*` CSS, "authored" in comments | `layout-*` / "layout" or "designed" | |
| data `mock-part-leaves.json`, `mock-part-timelines.json` | `part-leaves.json`, `part-timelines.json` | outside the slice |
| `mockMenuTarget` (core) | `menuTarget` | outside the slice |

---

## 5. Provenance wording in comments and identifiers (file:line, quote)

Original-runtime (Flash/AS3) vocabulary:
- `assets/clip-timeline.ts:30` "Stage construction/advancement precedes Main's ENTER listener."; `:41` "Registered actions execute after Main, before the presented EXIT pose."; `:74` "…does not recursively rerun the current frame script."
- `assets/art-clip.ts:31` "Last actual authored own placement survives timeline removal."; `:55` "Authored construction poses exist before the first registered frame script."; `:59` "Constructor goto takes effect before the first retained frame-script pose."; `:104-116` methods named `gotoAndPlay` and `gotoAndStop`; `:117-120` "Existing render children enter in reverse depth order BEFORE parent tags/removals… Engine removal of an independently owned root…"
- `assets/part-playback.ts:9-10` "Previous scripts precede the next entry, current scripts wait until after Main."
- `assets/projectile-bounds.ts:25` "Translations remain in twips throughout composition."; `:74` "Recover the declared integer twips from the pixel-source API."; `:105-108` "compose float32 matrices, transform declared leaf twips with ties-even BEFORE integer translation… this is neither paint nor getBounds(target)."
- `assets/projectile-geometry.ts:66` "Exact Script AABB"; `:81` "matrix translations are twips"; `:136-138` "…their vector contours are intentionally not imported"; `:205` "rather than via clipDepth".
- `assets/tank-bounds.ts:20` "Script width includes invisible children and masks…"
- `assets/display-list.ts:4` "Authored placements only…"
- `assets/mock-part.ts:44` "Frozen authored layout facts…"; `:69` "Area/covariance ellipses approximate each visible glint."
- `assets/asset-pack.ts:302` "…raw rasterSymbol remains authored-frame access."; `:502` "Nine independently initialized infectedbubblepop_398 clips…"; `:522` "Invisible green muzzle helper23 has geometry despite its zero-alpha placement."; `:681` "An authored empty frame stays empty…"
- `render/symbol-view.ts:241` "LAYER is an isolated surface: child ERASE must not punch through the game."; `:174` "Assigning alpha overwrites this object's alpha multiplier…"
- `render/glow-filter.ts:89-99` "Authored glow filter composition. H→V repeats once per authored pass, with an 8-bit floor… Exact Stage/DPR scaling remains unverified."
- `render/main-background-view.ts:45` "setPixel32 replaces overlaps within a layer…"
- `render/field-lower-effects-view.ts:12-14` "Projection of1551's depth4 mask over depth6… actual117→field→World transform… independent authored slot"
- `render/field-under-avatar-view.ts:6,23-24` "The 1551 depth10/12 branch only."; "Procedural approximation only: the authored exterior contour has a slit."
- `render/effect-projection.ts:8` "Mask and117 have separate retained ancestry and scale."
- `render/combat-effects-view.ts:76` "Procedural substitute for the authored isolated erase/glow animation."
- `render/minimap-view.ts:28` "…same viewport and cell spacing as the authored map."
- `render/mock-projectile-view.ts:5` "Numeric authored layout, procedural bubbles…"
- `render/pixi-renderer.ts:210` "Setup places HUD last…"; `:218` "Actual enemyLayer children…"; `:339` `authoredScale`.
- `services/win-screen.ts:7` "Attached under World before Setup draws Main; never changes Main to mode4."; `:24-25` "Root depth1 shade, depth2 transparent foreground… Main's independent flashes remain above the new child at10."; `:43` "Saves the current bitmap BEFORE filtering, only at2,4,...,38."; `:84` "Mouse-up deactivates before invoking the World callback; no reversal."
- `services/audio.ts:25` "The music player registers on the stage before the World/Main listener."; `:54-55` "SOUND_COMPLETE… Native looping would bypass its volume write…"
- `services/profile.ts:133` "Saving writes mainFPS, not Stage.frameRate…"
- `services/menu-pointer.ts:12` "MOUSE_UP dispatch and stage-wide geometry picking…"
- `services/upgrade-menu.ts:64` "Offline requests have already used World's exact lookup and preference draws."
- `services/stage-runtime.ts:8,37` "Main's run…", "Main registers the effects run before its own run…"
- `components/tank-creator.tsx:300-301` "Target MOUSE_UP records held motion before stage selection callbacks. The separate CLICK reads…"; `:595-596` "…Only the workspace CLICK or a rebind clears the retained marquee flag."; `:895` "Source hides these clips without removing their later CLICK listeners."; `:268` "Script-bound outlines…"
- `components/creator-controls.tsx:212` "Delete's target MOUSE_UP precedes the creator's stage release listener."
- `components/creator-save-dialog.tsx:123` "Export uses a freshly constructed tank with difficulty1; import recalculates it."
- `components/creator-enemy-stats.tsx:312` "The confirmation frame (art id 913) has button cutouts…"
- `components/creator-palette.tsx:144` "…preserves the authored fractional offset."
- `components/settings-panel.tsx:261` "Main-menu back_btn remains attached on frame2…"
- `components/stage-pointer.ts:12` "Preserve the authored CSS scale…"
- `components/upgrade-backdrop.tsx:6` "Setup's single saved image…"
- `components/win-panel.tsx:7` "Authored win art, with the retired Parts Pack Manager promotion intentionally omitted."
- `components/pause-panel.tsx:195` "Multiply the flat shade by the source parent alpha…"
- `components/game-shell.tsx:166` "Pause's standalone toggle only gates Massive Cannon."
- `app/globals.css:1647` "Authored placements of the settings screen…"; `:1783-1784` "Pause menu direct-child depths: title 3, settings 7, Info 79, hot keys 117 and main buttons 164+. These panes share the source parent alpha."

Original instance names used as identifiers (146 `_mc`, 26 `_btn`, 53 `_txt`, 6 `_dt` hits in 16 files). Examples: `play_btn`, `settings_btn`, `enemyCreator_btn`, `partsPacks_btn` (`game-shell.tsx:394-410`, `main-menu.tsx`), `btnPlay_mc`, `btn3_mc`, `btn5_mc`, `Paused_mc`, `rollover_txt` (`pause-panel.tsx`), `SymmetricMode_mc`, `LoadTank_mc`, `SaveExit_mc`, `Undo_mc`, `Resize_mc` (`tank-creator.tsx`), `TankLoad{n}_mc`, `btnSearchForTanks_mc`, `btnEnterTankID_mc`, `SearchForTanksScreen_mc`, `NotifyScreen_mc` (`tank-viewer.tsx`), `ws_continue_mc`, `ws_main_menu` (`win-panel.tsx`), `tankName_dt`, `creator_dt` (`upgrade-panel.tsx`), `endCap_mc`, `line_mc`, `mask_mc`, `inner_mc`, `turret_mc` (projectiles). The full list is in the raw grep output.

No "decompiled", "classic", "shipped" or quirk-preservation wording was found in this slice. Words with Flash-specific meaning found: `twips` (6), `MOUSE_UP`, `CLICK`, `ENTER`, `SOUND_COMPLETE`, `setPixel32`, `Stage.frameRate`, `getBounds`, `clipDepth`, `cacheAsBitmap`, `LAYER`, `ERASE`, `gotoAndStop` and `gotoAndPlay`.

---

## 6. Secrets, identifiers and the tank-code format

`src/game/services/tank-code.ts`:
- `SALT = 'm7U5kDYy5W'` (`:5`). Key = ASCII(`first3hex + last3hex + SALT`) = 16 bytes → AES-128 (`:13-21`).
- Wire format: `hhh` + hex(AES-128-**ECB**(PKCS7(plaintext))) + `hhh`. The 3+3 hex chars are random per encode and are part of the key (`:99-102`). Validation regex `^([a-f0-9]{3})(?:[a-f0-9]{32})+([a-f0-9]{3})$` (`:33`; repeated in `profile.ts:55`). ECB is emulated with Web Crypto CBC and a zero IV, block by block (`:22-27`, `:127-137`).
- Plaintext: `author,name,1,avatar(0|1),classId,life,reward,speed,difficulty,id,0` then `;key,type,twin,x,y,rotation,scale,radius` per part (`:103-121`). The header has 11 fields; the constants `1` and `0` are unexplained version or flag slots from the original.
- This is the original game's tank-code format and key. Codes are interchangeable with the original, which is the purpose. `docs/architecture.md:65` calls it "a compatibility format, not a security measure" and plans a replacement (workstream D).
- Dependents:
  - `services/profile.ts:24` (`sourceCode: undefined` on save), `:52-55` (validation);
  - `src/game/core/types.ts:43` (`sourceCode?: string`);
  - `src/game/core/tank-identity.ts:5` (roster identity **is** the encrypted `sourceCode` when present, so encounter and roster lookup depend on the exact strings);
  - `src/game/data/tanks.json`: **75 `sourceCode` strings**, the original built-in tanks in the original encryption, which decode to `author = Hero Interactive` and so on;
  - `src/game/core/viewer-code-flow.ts`;
  - UI: `tank-code-dialog.tsx`, `tank-viewer.tsx:274,296`, `creator-save-dialog.tsx:124`, `tank-library.tsx`;
  - tests hard-code the salt: `tests/tank-code.test.ts:40`, `e2e/creator-save-dialog.spec.ts:57`; plus `e2e/helpers/tank-code.ts` and about 25 other test, fixture and e2e files reference codes.
- Other identifiers:
  - storage key `soaptank.profile.v1` (`profile.ts:5`), `localStorage` only;
  - local tank ids `L{nextTankId}` starting `10000001` (`profile.ts:17,26`);
  - achievement `Tank Creator` (`profile.ts:37`);
  - default author `Soap Tank` (`creator-save-dialog.tsx:83`, previously `BubbleTanks3`).
- `services/extensions.ts`: `community.search`, `.publish` and `.rate` all throw `ServiceUnavailable` (known). Callers: `creator-save-dialog.tsx:180` and `tank-viewer.tsx:286`, both reachable from visible buttons.
- Endpoints and network: none. The only `http` strings are the SVG and XLink namespaces (`asset-pack.ts:312`, `svg-mask.ts:6`, `icon.svg:1`). No `fetch`, `XMLHttpRequest`, `WebSocket` or `sendBeacon`. Dynamic `import()` only for local modules and `pixi.js`.

---

## 7. Third-party material

- Fonts: no `@font-face`, no font files, no Google Fonts. `globals.css` uses system stacks only: `Verdana, Arial, sans-serif` (`:21`), `'Comic Sans MS', 'Trebuchet MS', sans-serif` for `.mock-lettering` (`:277`), Arial and monospace elsewhere.
- Original font names in data reach the code like this:
  - `upgrade-panel.tsx:36` maps `piece.font === 'Billo'` to Arial bold (the only literal original font name in the slice);
  - `creator-text.tsx:72` and `creator-controls.tsx:46,63` use Arial if `font.startsWith('Arial')`, otherwise `monospace`, so `GoldyRound_8pt_st` becomes monospace;
  - **`pause-panel.tsx:183` passes `glyph.font` straight to SVG `fontFamily`**, which emits `Accidental Presidency` from `hud-geometry.json`;
  - **`win-panel.tsx:83` passes `piece.font`**, which emits `Billo` from `win-geometry.json`.

  These two would render in the original's fonts on any machine that has them installed. Elsewhere they fall back silently.
- Images: none loaded at runtime. All rasters are canvas or SVG data URLs built in-process (`asset-pack.ts:88,696-714`, `mock-part.ts:171-174`). `icon.svg` is hand-written. The branding PNGs are not used by the app (README:8).
- Icons in `ui.tsx:40-80` are simple hand-written 24×24 stroke paths with no licence header. They resemble generic Lucide or Feather style but are not copies as far as I can tell. The info-icon path in `creator-selection-info.tsx:46-53` looks traced from the original (twip coordinates).
- Shaders: `filter-shaders.ts`, `color-filter.ts` and `glow-filter.ts` are project-written GLSL for Pixi, with no licence headers.
- Dependencies used directly: `pixi.js`, `react`, `next`, `tailwindcss` (`@import 'tailwindcss'` in `globals.css:1`).
- No copied snippets with licence headers found.

---

## Not checked
- `src/game/data/*`, `src/game/core/*` and `src/game/simulation/*` beyond the samples quoted above. Of particular interest there: `tanks.json` authors and IDs, `tank-viewer.json` placeholder texts (`Physter`, `by Tomas`), `CREATOR_EDIT_ERRORS`, `SETTING_ROWS`, `tutorialDescription`, `mapModeName`, and every remaining text field.
- `globals.css` was scanned by pattern, not read line by line.
- I did not run the app, so which data `initialText` values actually appear on each viewer frame is unconfirmed.
- I did not compare the synthesised music with the original tracks.
- I did not decode a built-in `sourceCode` to confirm its plaintext. The author field is inferred from the parallel `author` key in `tanks.json`.
- Tests, e2e, tools, docs and README were only grepped for dependents.
