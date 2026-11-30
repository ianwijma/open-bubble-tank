# Data crawl: `src/game/data/*` on branch `v2` (HEAD ce9eecb)

Method: `scripts/crawl.py` walked every JSON file and listed every distinct key (with counts and key paths) and every distinct string value. Raw dumps for each file are in `audit/raw/<file>.txt`. `scripts/texts.py` put the one-glyph-per-object text back together (grouped by y, sorted by x). Its output is in `audit/texts1.txt` (creator-guide, creator-dialogs), `audit/texts2.txt` (creator-controls, creator-palette) and `audit/texts3.txt` (hud, settings, tank-viewer, upgrade, win, main-menu, tutorial). `scripts/terms.py` ran a case-insensitive regex for brand and name terms over the raw file text. `scripts/keyuse.py` searched src, tests, e2e and tools for every key used as a property (`.k`, `'k'`, `k:`, destructuring). The 75 tank `sourceCode` strings were decrypted with the project's own scheme (AES-128-ECB, key = first3 + last3 + `m7U5kDYy5W`). The decrypted headers are in `audit/decoded-headers.txt`.

---

## A. Names and references (item 1)

### A1. Original maker "Hero Interactive"
| File | Where | Count | Status |
|---|---|---|---|
| tanks.json | `author` | 72 of 75 tanks | known |
| allies.json | `author` (`swarm`, `mine`) | 2 | known |
| upgrade-screen.json | `widgets[4].fields[1].initialText`, `widgets[5].fields[1].initialText` = `"by Hero Interactive"` (`creator_dt`) | 2 | known |
| parts.json | 4006 flavor: "It took 7 Hero Interactive interns to decide that gluing 5 basic cannons side by side was going to be awesome." | 1 | known |
| **tanks.json `sourceCode`** | **The encrypted header of every code embeds the author: 72 × `Hero Interactive`, 3 × `Jason`. Example: `Hero Interactive,Basic Tank,1,1,1,1,1,1,0,A10000063,0`** | 75 | **NEW. Renaming `author` does not remove the name, because the ciphertext still carries it, and roster identity uses that ciphertext. ("Copy Code" does not: it encodes a fresh code from the plain fields.)** |

Code effect: `author` is READ and shown to the player. See `src/components/upgrade-panel.tsx:263` `` `by ${tank.author}` `` and `src/components/tank-viewer.tsx:557` `` `By ${selected.author}` ``. The value is also part of `tankRosterIdentity`. No test or e2e spec asserts the literal "Hero Interactive".

### A2. Series name "Bubble Tank(s)" / "BT3"
parts.json:
- 3002 flavor: "Do Bubble Tanks have brains?  Maybe they have drivers?  Not sure, but somehow this weapon is able to stun those tanks really well." (known)
- 3008 flavor: "This is the gun all other Bubble Tanks weapons aspire to be." (known)
- 4015 flavor: "...this is the gun that makes many BT3 players break down and cry." (known)
- **6001 `summary`: "Causes the enemy to seek out the player's Bubble Tank."** (NEW. It is in `summary`, not `flavor`.)
- **6003 `summary`: "Causes the enemy to avoid the player's Bubble Tank."** (NEW)
- 2015 `shortName` "BT's" (Bubble Thrower). This is a coincidental abbreviation and low risk, but it is a literal "BT" token.

No other file contains "bubble tank", "BT2", "BT3", "Arenas", "Tower Defense", "Armor Games", forum or wiki terms, or URLs. The `www.` hit in parts 1504 is "Eeeewwwww.", a false positive.

### A3. Real people and usernames
| File | Text | Count | Status |
|---|---|---|---|
| tanks.json | `author: "Jason"`: E10000021 "Tester", E10000020 "Tester Tiny", E10000012 "Rockets" | 3 (also inside their sourceCode) | NEW (as an explicit list) |
| tank-viewer.json | `largeName_txt.initialText: "Physter"` at `widgets[1].fields[0]` and `widgets[3].fields[2]` | 2 | **NEW. Probably a community tank name or username** |
| tank-viewer.json | `largeAuthor_txt.initialText: "by Tomas"` at `widgets[1].fields[1]` and `widgets[3].fields[3]` | 2 | **NEW. A real first name used as an author placeholder** |
| tanks.json | tank name "The Eric" (A10000044) | 1 | NEW. Probably a person (in-joke) |
| tank-viewer.json | `txtTankID_txt.initialText: "TankID: A1000034"` | 1 | placeholder that looks like an original ID |

`tank-viewer-art.tsx:50` renders `values[f.name] ?? f.initialText`, so these placeholders show whenever a value is missing.

**Distinct authors:** `Hero Interactive` 72 (tanks) + 2 (allies) = 74. `Jason` 3. Nothing else.

### A4. Sponsor and portal fingerprints
- hud-geometry.json `pause.pieces[6].name = "btnPlayMoreGames_mc"` (symbol 1635). This is the sponsor's "Play More Games" button instance (NEW).
- main-menu-geometry.json `partsPacks_btn`, and the win-panel comment "Parts Pack Manager promotion intentionally omitted". These are leftovers of the original's online parts-pack feature.
- creator-dialogs.json "Share it online!", "Your tank was NOT saved to the server successfully. :(", "Share Your Tank". These are generic wording, but they describe the original's online service.

### A5. Third-party brands, films, characters and memes
parts.json flavor (93 records, 81 distinct texts):
- 2017 "I'MA FIRIN MAH- No. Just no." The "Shoop da Whoop / I'm firin' mah lazer" meme (Dragon Ball parody).
- 4026 "Can't touch this. Well, actually you can..." MC Hammer song title.
- 2003 "...The world may never know." The Tootsie Pop advert slogan.
- 4008 "4 out of 5 dentists agree: this gun is going to hit you." The Trident gum advert claim.
- 2009 "Unstoppable AND unpoppable. 'Nuff said." Stan Lee's catchphrase.
- 2012 "...is a lover, not a fighter." A common idiom (a song lyric).
- 4021/4022 "...these things are the Einsteins of the bullet world." A real person's name used as an idiom.
- 2014 "You must be 46 inches tall to use Mega Cannon." Theme-park parody.
- 4019 "This bullet parts the seas with destruction!" Biblical allusion.
- 2022 "You son of a gun..." idiom.

tanks.json names that match well-known IP or titles:
- "Blade Runner" (film and trademark)
- "Punisher" (Marvel character and trademark)
- "Loki" (Norse god, also a Marvel character)
- "Insidious" (film title)
- "Annihilator" (Marvel, band)
- "The One Tank" (Matrix/LOTR allusion)
- "Shock and Awe" (military doctrine)
- "Imperator", "Icarus", "Ajax" (mythology, generic)
- "Moebus" (likely Möbius)
- "Battle-Bubble II"

"Blade Runner" and "Punisher" match the titles of existing works. Whether any of these names is a legal problem was not assessed.

---

## B. Original authored expression (item 2)

### parts.json (93 records)
- `name`: 93 (85 distinct). `pluralName`: 93 (83 distinct). `shortName`: 93 (79 distinct). `damageText`: 73 non-empty (53 distinct). `summary`: 78 non-empty (70 distinct). `flavor`: 93 (81 distinct, about 1,275 words).
- **Flavor texts are distinctive creative writing copied verbatim from the original.** Examples: "Small Bubble knows he's small, but that doesn't make him any less important.", "Taking up the family business of attacking tanks is fine and good, but Enemy Spawner would love to have at least one kid be a doctor.", and the dialogue between 2 Parallel and 3 Parallel. Some original typos are preserved: "flame thower's", "afrad", "knowbody", "missles". This is the largest block of copied literary expression in the tree. The full list is in `audit/raw/parts.json.txt`.
- `summary` and `damageText` are short functional descriptions ("Fires 3 bullets side by side."). Thin expression, but still verbatim.
- Part names: some are generic ("Basic Cannon", "Machine Gun", "Shield", "Radar") and some are distinctive coinages ("Bullet Buster", "Doomsday Infector", "Apocalypse Cannon", "Drone Converter", "Seeker Carrier", "Sapper Drone", "Wall Flower", "Ripple Generator", "Air Bladder Cluster", "Wiggle Cluster", "Bubble Whip", "Bubble Thrower", "Neutralizer", "Spin-Fire").

### tanks.json and allies.json
- 75 tank names and 2 ally names ("Swarm Ally", "Mine Layer Ally"). Distinctive coinages include "Death Larva", "Super Hellbug", "Hellbug", "Flittering Terror", "Quil-Bug", "Whispy", "Pillbug", "The Harbinger", "The Forsaken", "Biomass", "Widower", "Plan B", "Pew Pew", "Rocketz" and "Deadhead". The rest are generic adjectives.
- Every tank's part layout (1,786 part placements) is the original designers' composition.

### UI prose (reassembled glyph text plus initialText plus `text`)
- **creator-guide.json** (6 tutorial frames, original text): "Welcome to the Tank Editor/Creator!", "You can switch between section tabs to view which parts are currently available to you to use during tank creation.", "Drag a tank part from this box onto the stage with your mouse.", "Your current building-restrictions are displayed and updated as you add new parts to the stage.", "You can arrange, align, and remove with ease by using these buttons.", "You can scale and rotate parts using these sliders.", "You can toggle symmetric mode on and off for easy editting." (typo kept), plus BACK and NEXT.
- **creator-dialogs.json** (about 25 distinct strings): "Are you sure you want to exit without saving?", "Continue without saving", "Type your name...", "Author Name:", "Tank Name:", "Save Your Tank", "Please provide your author name and a name for your tank!", "Share it online!", "Return to Editing", "Exit the Tank Editor", "Copy Code to Clipboard", "Save Complete!", "Your tank has been saved to this machine!", "Here is the tank data:", "This text can be saved in a notepad (or other text editor) file on your local machine. You can then email it to friends (or yourself, if you are on a public computer).", "Think your tank is particularly awesome?", "- or -", "Error Message Here", "Share Your Tank", "Error Encountered", "Your tank was NOT saved to the server successfully. :(", "This is the alert text", "Error", "(Click anywhere to close)". Mostly functional. The longer sentences are verbatim original.
- **creator-palette.json**: labels (Body, Primary, Secondary, Passive, Weapons, Behavior, Speed:, Damage: 0, N/A, yes/no ×21), "Using suggested settings will wipe current settings." ×9, "Must be class 6 or higher." ×2, "Click and Drag Object", and two original developer placeholders: "This is the summary text, it is now taking up 2 lines. &nbsp;Maybe it needs one more for good measure." and "This is the flavor text, ... Blah blash blaskjalskjdflaksjdflkajslkdfjlaksjflkajslkfjaaksdjfasdf".
- **creator-controls.json**: Align to Center, Bring to Front, Send to Back, Delete Selected, Undo Last, Symmetric Mode, Load a Tank...., Save and Continue, Save and Exit, Exit, Use Suggested Settings, Bubble Points:, Gun Points:, Complexity Cost:, Bubbles returned, Life, Speed, Resize, Rotate, Stats, EnemyInfo, Name:. All generic labels.
- **tank-viewer.json** (about 60 distinct): sort and navigation labels (Sort By Name/Author/Bubbles/Class/Guns, First/Prev/Next, Copy, Copied, Flag, Flagged, Delete, Edit, Details, Save, Saved, Submit, Yes, No, X, Back), "Welcome to the Tank Viewer Screen!", "Search through your locally stored tanks here.", "Select This Tank?", "Delete This Tank?", "You Cannot Select This Tank", "You do not have the parts available", "The tank(s) you've requested\ncould not be loaded.", "Please Enter Tank  Code Below", "Enter Code Here", "Retrieving Tanks", "Loading Tanks . . .", "Search for a tank is what i lets you do" (original placeholder, broken grammar), "Page: 100 out of 100", "abcdefghijklmnopqrstuvwxyz", "My Avatar Tank", "My Saved Tanks", "All Saved Tanks", "Tank From ID", "Load Tank Code", "Create a Tank", "Tank Statistics", "Already Owned", "[Click Anywhere to Continue]", plus the A3 placeholders.
- **upgrade-screen.json**: "Upgrade Your Tank" (Billo font), "Edit Your Current Tank", "Choose or modify a premade tank:", "or choose from the following...", "Loading Tanks . . .", "My Tank Name", "Class: 6", "Primary: Basic", "Secondary: none", "Passive: none", "Edit", "by Hero Interactive" ×2, and an internal "retired separator1906".
- **win-geometry.json** (distinctive, short): "You've Proven Yourself The Greatest!", "But wait!  The game isn't over!  It never is!", "You can continue playing for as long as you'd like and\nstill see all new tanks that you've never seen before!", "Or You can head back to the Main Menu".
- **tutorial-art.json** (original tutorial captions): "Use asd keys to move" / "Use your mouse to aim," / "hold to shoot." / "Try moving outside" / "this bubble" / "w"; "You have jumped to" / "a new bubblefield!"; "Taking damage will" / "reduce your life total." / "Collecting bubbles" / "will replenish lost life."; "Press \"P\" to pause!" / "This brings up a" / "menu full of options."
- **settings-geometry.json**: generic labels (Settings, Hotkeys, HotKey Options, Up:/Down:/Left:/Right:/Pause:, Change Lock:, Game Speed:, Graphics:, Music:, Sound:, Screen Shake:, Efficiency Mode (Slow Computers):, Frame Rate, Quality, Low/Medium/High, Slow/Regular/Fast, On/Off, Save Settings, BACK, Select box, then press key).
- **hud-geometry.json**: "temporary text" (glyphs, original placeholder).
- Game vocabulary in waves.json, rules.json and roster.json: archetype keys TinyDeadHead, SmallDeadHead, SmallFighter, Balanced, EarlyHeavy, MediumDeadHead, Fighter, LightHeavy, HeavyMiniBoss, Heavy, VeryHeavy, SmallSupport, HeavyFighter, SuperFighter, FighterMiniBoss, OpenEarlyUnit, OpenFighter, OpenHeavy, OpenMiniBoss (19). These are the original's internal names and are not shown to the player.

Assessment: the creative writing is the parts.json flavor text (81 distinct), the win-screen lines, and arguably the tank and part coinages. The editor guide, tutorial and dialog lines are functional instructions, with low but non-zero originality, and they are verbatim.

---

## C. Provenance and format fingerprints (item 3)

| Key / value | Count and files | Code reads? | Class |
|---|---|---|---|
| `isPO3` | 8,286: attachment-geometry 295, effect-clips 2,507, mock-part-timelines 5,063, pickup-display 94, projectile-clips 327 | 0 references | **UNREAD. Strip.** |
| `leafSymbols` | 1 (effect-clips) | 0 | **UNREAD** |
| `spreadMode` | 1 (main-background) | 0 | **UNREAD** |
| `backgroundClipDepth` | 1 (main-menu-geometry) | 0 | **UNREAD** |
| `connector` | 1 (minimap-geometry) | 0 | **UNREAD** |
| `staticIds` | 11 (creator-dialogs 5, creator-guide 6) | only type declarations in `core/creator-dialogs.ts` and `core/creator-guide.ts` | UNREAD at runtime (remove the type field too) |
| `omittedSymbols` | 1 (win-geometry) | tests/win-screen.test.ts only | test-only |
| `turretBuilder` | 1 (projectile-art) | dynamic string index in weapons.ts:434 | probably READ (dynamic) |
| `sourceCode` (encrypted original tank codes) | 75 (tanks.json) | READ: `core/tank-identity.ts` (roster identity), `services/profile.ts`, 31 files including e2e | READ. Dropping it changes identity to the JSON fallback, which still works by design. The ciphertext embeds "Hero Interactive" and "Jason" (A1). |
| `charId` | 2,468 (6 files) | READ (19 files: art-clip, asset-pack, display-list...) | STRUCTURAL |
| `depth` | 9,391 | READ | STRUCTURAL |
| `clipDepth` | 6 | READ | STRUCTURAL |
| `ratio` (placement morph ratio and gradient stop) | 561 | READ | STRUCTURAL |
| `remove`, `mult`, `add`, `frame`, `frameCount`, `placements`, `sprites` | thousands | READ | STRUCTURAL (SWF display-list model) |
| `symbol` (numeric SWF character IDs) | 1,214 across 23 files, plus symbols.json, weapons.ts (1721/1717/1792/2178), status-art.ts | READ (138 files). The asset gate keys artwork by these IDs. | STRUCTURAL (renaming means remapping the asset gate) |
| `fontId` | 164 | READ (creator-palette.ts) | READ |
| `font` values `Accidental Presidency` (40), `GoldyRound_8pt_st` (75), `GoldyRound` (1), `Billo` (7), `_sans` (34), `Arial` (many) | hud, settings, upgrade, win, creator-*, tank-viewer, main-menu | READ: `pause-panel.tsx:183` and `win-panel.tsx:83` pass the name straight to CSS `fontFamily`, and `upgrade-panel.tsx:36` compares `'Billo'`. Others map to Arial or monospace. | READ (known) |
| `advances` (glyph advance-width tables per field) | 85 (creator-dialogs 36, tank-viewer 37, upgrade-screen 12) | READ (creator-palette.ts) | READ |
| `fonts` (4 tables × 114 glyph advances, IDs 131, 142, 369, 741) | creator-palette | READ | READ (see D) |
| `ascent` (e.g. 927), `lineHeight`, `spacing`, `wordWrap`, `deviceFont`, `align`, `maxLength`, `bold`, `italic` | about 190 each | READ | STRUCTURAL (SWF EditText record) |
| `initialText` | 162 | READ (rendered as the fallback text) | READ |
| `staticDepths` 145, `boundsMatrix` 258, `cacheAsBitmap` 3, `compositeSource`/`knockout`/`passes`/`blurX`/`blurY`/`strength`/`inner` (SWF GlowFilter) 32, `blendMode` 1, `registersFrame1` 3, `frameBounds` 3, `textMatrix` 1 | | all READ | STRUCTURAL |
| AS instance names (`*_mc`, `*_txt`, `*_dt`, `*_btn`) as values | tanks 2,733 (part `key`/`twin` "N_mc"), allies 25, tank-viewer 217, hud 71 (+7 as keys: `ButtonTankOut_mc`, `Button2Out_mc`...), settings 56 (+3 keys), creator-palette 40, upgrade 38, creator-dialogs 15, creator-controls 13, field-display 11 (`BF_BG_mc`, `BFPoint_top_mc`...), projectile-geometry 11, mock-part-timelines 35, main-menu 5, others 1 each | READ. `key`/`twin` are part identity; `name` is used for lookups | READ (renaming = code change) |
| `instanceNNNNN` (Flash auto-generated instance names) | 227 (boss B10000001 part keys `instance32403`...`instance32965`) | READ as part `key` | READ |
| `textNNNN` (31, creator-dialogs), `depthN` (67, settings), `emitterN` (74), `ikNode_13..19` (7, mock-part-timelines; Flash IK armature nodes) | | names READ | STRUCTURAL |
| Encryption salt `m7U5kDYy5W` | `src/game/services/tank-code.ts` (code, outside this slice) | READ | the original's tank-code key, a fingerprint |
| Comments | weapons.ts "transcribed from dossier 06/07"; status-art.ts "numeric IDs come from the symbol table" | — | mild provenance references |

No hashes and no frame-label strings were found, apart from the mine-art `labels: {armed: 41}` and the timeline-scripts types (`stop`, `jump`, `random-jump`, `y-branch`, `random-branch`), which are decompiled frame scripts turned into data.

---

## D. Embedded third-party material (item 4)

- **Glyph outlines:** none. No file has shape-record, edge or contour data for fonts. Text is stored as character plus position plus size plus colour.
- **Font metric tables:** creator-palette.json `fonts` holds 4 tables of 114 per-character advance widths. IDs 131 and 142 match Arial's metrics (digits 570, space 285 per 1024 em). IDs 369 and 741 are a pixel font (multiples of 128) labelled `GoldyRound_8pt_st`. There are also 85 per-field `advances` subsets (Arial and `_sans` values). Metrics are facts, generally not protected, but they were copied verbatim from the SWF's embedded DefineFont tables. Low risk.
- **Vector path data:** only upgrade-screen.json has `paths.d` (10 SVG paths): rounded rectangles (±87.5 × 79/149.5, ±262.6 × 11.2), a 130-px circle, and the rectangles 50×17 and 550×450. These are trivial primitives, not artwork outlines.
- **Shape tables** (`shapes` in attachment-geometry 33, mock-part-timelines 25, field-display 7, projectile-geometry 79): bounds only, plus fill/line colour and width (projectile-geometry, including 10 morph start/end bounds). No outlines.
- **UI art kinds** (creator-*, tank-viewer): `rect`, `text`, `arrow`, `up-arrow`, `right-arrow`, `detail-arrow`, `detail-panel`, `scroll-grip`, `checked-box`, `warning-triangle`, `warning-mark`. Each has bounds and a colour, and the project draws them procedurally.
- **part-geometry.json** (73 parts): per-part lists of bubbles (1–21 per part), each with a leaf id, matrix, ellipse rx/ry, line width, alpha, tint and accent. These are **abstract placement numbers (ellipses)**, but they record exactly how the original artists arranged each part's bubbles, so they are derived from the artwork's composition.
- **mock-part-leaves.json** (24 leaves): base, light, spot and rim colours plus circles, each with 164 "glint" ellipses given to 5 decimals with rotation and role. These numbers are the closest thing to traced artwork: a numeric approximation of the original bubble-highlight drawing. They are still ellipses, not outlines. Medium-low risk.
- **Animation timelines** (attachment-geometry 14 sprites, mock-part-timelines 109 sprites/5,097 placements, effect-clips 23 sprites/2,619 placements, projectile-clips 14, pickup-display 5, projectile-geometry 53, timeline-scripts 341 frame actions): per-frame transform and colour keyframes copied from the original's MovieClips. These hold no pixels or outlines, but they reproduce the original animators' motion data verbatim.
- **Other numeric curves:** screen-effect-art opacity curves (ink 100, collapseFlash 30, collapse); main-background gradient (3 stops); whip.json (30 frames × 3 points); emitters.json (muzzle offsets); hud, settings, minimap, win and main-menu layout coordinates. These are abstract placement numbers.
- **Bitmap, base64 and audio:** none. No base64-like strings, no data URIs, no long hex except `sourceCode`.

---

## E. Unimported files (item 5)

- **whip.json: confirmed unread.** Nothing in src, tests, e2e or tools imports or reads it. `projectiles.ts` imports `./whip`, which is `simulation/whip.ts`. There is no `readdir` or glob of the data directory.
- Every other data file is imported. symbols.json is reached only through status-art.ts. parts.json and tanks.json go through catalog.ts, and many e2e specs also `readFileSync` tanks.json.

---

## Not checked
- Whether every READ key is semantically required. The usage grep is lexical, and generic names (`depth`, `key`, `name`, `symbol`) match a great deal.
- The decrypted part rows of `sourceCode` beyond the header (only the author and name fields were checked).
- The visual originality of the numeric timelines. They were judged by their structure.
- Code outside `src/game/data`, apart from the font, author and sourceCode reads noted above.
