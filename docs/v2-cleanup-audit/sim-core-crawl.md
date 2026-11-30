# Provenance crawl: src/game/simulation (72) + src/game/core (55)

Tree: branch `v2` checkout (read-only). Paths below are relative to `src/game/`.

Method: every comment line in all 127 files was extracted (713 lines, `comments.txt` alongside this file) and
read in full; every string literal in the slice was listed and read; identifiers were scanned with targeted
greps (AS3 API names, `_mc`/`_txt` instance names, PascalCase method names, `loc`/`param` temporaries, numeric
symbol IDs, part-ID literals). Code bodies were read in full for: weapons.ts, collision-sound.ts, weapon-aim.ts,
constants.ts, display-values.ts, main-background.ts, weapon-cycles.ts, math.ts, shield-art.ts, target-lock.ts,
menu-hit.ts, pickups.ts (1-50), hotkeys.ts (1-40, 95-117), upgrade-offers.ts (1-30), pause-motion.ts (1-30),
settings-screen.ts (196-216), world.ts (1118-1134). All other code bodies were scanned via the greps above
(every line holding a 3+-digit literal, a state/frame number, or an AS3/original-style identifier was read),
not line-by-line.

No `loc1`/`_loc2_`/`param1`-style temporaries exist anywhere in the slice. No PascalCase method declarations
exist. No URL, http endpoint, salt, key, checksum or highscore API exists in the slice.

---

## 1. Term counts and classification

Counts are raw case-insensitive line hits across both folders (comments + code).

| Term | Hits | PROVENANCE | ORDINARY / notes |
|---|---|---|---|
| original | 2 | 0 | registered-effects.ts:17,124 "original object/display object" = the pre-registration instance |
| the game | 0 | - | - |
| shipped | 4 | 4 | all provenance (see list) |
| source | 47 | 0 | `sourceFrame`, `sourceCode` (tank code), `source.x` vars, "source-over" blend |
| authored | 51 | ~40 | "authored" almost always = laid out in the original Flash timeline (`authoredX`, `authoredProjectileBounds`, "authored radii", "authored slot", kind `'authored'`). behaviors.ts:10 "authored order" and upgrade-loading.ts:12 are ambiguous |
| measured | 4 | 3 | registered-effects.ts:60, display-geometry.ts:150,171. hud.ts:51 "measured in game frames" is ordinary |
| captured | 12 | 0 | field-display `capturedUnder`, hud.capture(), pointer capture |
| observed | 9 | 0 | `observeActorArtwork`, observers set, world.ts:587 |
| decompiled / native / classic / faithful / port / "as in" | 0 | - | clean |
| reference | 58 | 0 | object references |
| matches | 8 | 0 | `matchesRule`, "first exact identity match" |
| legacy | 7 | 2 | upgrade-offers.ts:14 `legacy2013` alias; `legacyShieldFilm` (shield-art.ts:4, tank-art.ts:2,9) names a compatibility path; part-unlocks.ts:3, tank-eligibility.ts:7, field-population.ts:44 "legacy profiles/readout" = old save format (ordinary) |
| retain/retained | 119 | ~8 | mostly ordinary ("retained reference"); provenance only where it means "keep the original's quirk" (listed in section 2) |
| quirk | 4 | 4 | all quirk-preservation |
| preserve | 12 | 6 | see section 2 |
| deliberate / intentional | 6 | 6 | see section 2 |
| bytecode | 1 | 1 | pickups.ts:27 |
| movie | 2 | 1 | target-lock.ts:1 "base movie"; viewer-panes.ts:70 ambiguous |
| `Main` (original document class) | 37 | 37 | e.g. "Main ENTER_FRAME", "World → Main → stage chain", "Inside-Main births" |
| `Setup` / `Run` / `constructor` (original method names as nouns) | 42 / 67 / 50 | most | "virtual Setup", "base Run", "inherited Run", "constructor verification" describe the original's class methods |
| ENTER_FRAME / ENTER / EXIT (Flash frame lifecycle) | 59 | all | Flash Player event model |
| gotoAndStop / gotoAndPlay | 5 | 5 | field-display.ts:224, upgrade-loading.ts:216, + code |
| hitTestPoint | 7 | 7 | field-queries.ts, display-geometry.ts |
| localToGlobal / globalToLocal | 16 | 16 | weapons.ts:218, actor-parents.ts:122, healing.ts:94; also method names on ActorParents |
| addChild / removeChild | 11 | 11 | Flash display-list API |
| twip(s) | 54 | all | Flash unit (1/20 px): display-values.ts, display-transform.ts, world.ts:1295, `displayTwips` |
| StaticText | 12 | 12 | display-geometry.ts, static-text-geometry.ts (+ error strings) |
| "Script width/bounds/getter" | 7 | 7 | ActionScript `width` getter semantics |
| frame script | 3 | 3 | pickup-display.ts:71, upgrade-loading.ts:218, projectile-timelines.ts:56 |
| `_mc` instance names | 96 | all | original timeline instance names (see section 4) |
| `_txt` instance names | 24 | all | original text-field instance names |
| numbered states (`state0..3`, `mode4`) | 11 | 11 | original's numeric state machine; code now uses named states but comments keep numbers |
| `symbol` (SWF character ID) | 95 | ~60 | `bullet.symbol === 1802` etc. |
| Fixed8 / MovieClip / DisplayObject / getBounds | 0 | - | but "signed8.8" appears (display-values.ts:1, viewer-highlights.ts:58, main-effects.ts:8) = Fixed8 by another name |

### PROVENANCE instances (explicit "the original did this"), by file

**simulation/bubble-buster.ts**
- :7 `Writes only state2 and its current movement vector on the first enemy clip.` (numbered state)
- :15 `Run moves unconditionally, then checks the movement gate...` (original method name)
- :19 `// Turret is the sole live shipped subtype which switches the movement gate off.`

**simulation/pickups.ts**
- :7 `/** Life bubble spawning, including its shipped denomination quirks. */`
- :27 `// Bytecode uses the five-count % 5, rather than the remaining value % 5.`
- :45-46 `The pickup's constructor draws speed; Spawn then writes pose, adds the child, calls Setup ... Frame1 registration timing is unresolved.`

**simulation/infection-projectile.ts**
- :4 `It reads x/y from the enemy array itself (NaN), so its shipped retarget loop cannot select an enemy.`

**simulation/turrets.ts**
- :12 `Enemy aim raises #1069 for the cached avatar's missing inner_mc.` (#1069 = Flash ReferenceError code)
- :15 error string `'Shield Turrets target has no inner_mc (#1069)'`
- :67 `EnemyTurret/EnemyTurretBuilder test both masks...` (original class names)
- :93 `// The beam flag starts true for every shipped class; this contact leaves the shot alive.`

**core/target-lock.ts**
- :1 `The base movie has no part that sets locking. A future parts pack owns this controller.`

**simulation/registered-effects.ts**
- :58-60 `Before-ENTER construction first presents frame1 in the next cohort. Inside ENTER construction also presents frame1 in that cohort (measured separately).`

**core/display-geometry.ts**
- :149-150 `Tagged StaticText does not test SKIP_MASK or assigned masks. Only the assigned-mask bypass is measured; being a text mask remains unsupported.`
- :171 `// The measured text wrappers require an inverse before children.`
- :91 `Internal stage-space shape query, not the public hitTestPoint argument mapping.`
- :72 `Script width: transform each declared leaf before integer-twip union.`

**simulation/sapper.ts / projectiles.ts / beams.ts** (verification against original constructors)
- sapper.ts:48 `// Preserve the accepted-shot entropy adapter pending complete constructor verification.`
- projectiles.ts:176 `// Preserve accepted-shot RNG consumption pending the full constructor audit.`
- beams.ts:43 `// Keep the existing accepted-shot entropy adapter pending constructor evidence.`
- sapper.ts:84 `The sapper constructor stops on frame3; base Setup immediately steers toward the avatar.`

**core/upgrade-offers.ts**
- :14 `// Its raw ID lookup also does not apply the renderer's legacy2013 alias.`
- :24 `/** GetDefaultTank: exact class/GP/tier, newest matching profile record first. */` (original method name)

**core/constants.ts**
- :15 `// The creator's rings (symbol 819): authored radii.`

**simulation/forcefield.ts**
- :15 `// Run49–56 re-adds the existing wrapper, without Setup or a recharge animation.` (reads like a line/offset range inside the original `Run`)

**simulation/collision-sound.ts**
- :4-5 `Collision-detected overrides that never play the collision sound. The symbol identifies the virtual callback...`

**simulation/under-avatar-size.ts**
- :6 `// 1544 has exactly one identity-placed shape1543.`

**simulation/field-display.ts**
- :71 `Radius, with initial0 and ordinary sqrt (no catalog minimum10).`
- :121 `Concrete117 instance, distinct from authored1540 and from effect requests.`
- :224 `Explicit bfStartDisplay.gotoAndStop selection; map metadata is not this retained clip.`
- :254 `Creates117 under the actual wrapper's authored1540 slot.`
- :258 `The first-field branch copies root X/Y; the next branch copies1540 X/Y.`
- :270 `Removes117, then the wrapper.`
- :282 `PlaceAvatar capture, not a live callback...` (original method)
- :340 `AdjustBubblefieldObjects / movement branch...` (original method)
- :432 `DeathAnimPart3 assigns Y then X (chained assignment)...` (original method)

**simulation/world-display.ts**
- :66-68 code `this.instance(1781)`, `this.instance(1718, top)`, `this.instance(1780)` (SWF IDs)
- :79 `Chained assignment sets Y, then X; it replaces the authored scale.`
- :133, :137 `Main's translation and fixed World origin...`, `Actual World → Main → stage chain`
- :159 `117 is a real nested child until removeChild...`

**simulation/effect-playback.ts**
- :47 `All15 plain constructors and their numeric descendants.`
- :100-101 `Inside-ENTER births initialize before EXIT, holding1 through the next entry. Every root constructor is plain; the existing2069 stop action runs normally.`

**simulation/field-population.ts**
- :128 `// A field root is1551; its1667 tutorial is a separate child identity.`
- :75 `...separate hit/Script-width arithmetic.`

**simulation/world.ts**
- :522 `The tail follows the mode switch, including state1 pause.`
- :545 `Retained artwork continues when Main in mode4 skips the world run listener.`
- :564 `Pausing player control selects state3: effects/ENTER_FRAME shrink continue, HUD Run stops.`
- :580-581 `State0 detects an exit ... subsequent state2 frames skip it.`
- :1127-1128 `The fresh profile rolls its default-vs-server preference even though both routes reach the default tank when retired search is unavailable.`
- :1234 `Attaching a new field constructs1551 and its actor-layer tutorial...`
- :1257 `Setup finishes, then samples with authored BF_BG scale1.`
- :1295 `const entry = 317 * next.scale; // BF_over_detail_mc markers: ±6340 twips.`
- :1340 `The marker belongs to next.BF_over_detail_mc; the avatar belongs to World.`
- :944 `Explicit CreateEffect adapter for host controls` (original method)

**simulation/world-flow.ts**
- :40 `The pause menu is not opened from state2.`
- :56 `Placing the avatar assigns both fields to1; closing writes only the state to0.`
- :94 error string `'MoveAvatarToNewBubblefieldLocation read a missing destination'` (original method)
- :98 `A cached ordinary enemy keeps state1 after deactivation...`
- :101 error string `'EnemyAI.Run read deactivated actor data or movement'` (original class.method)

**simulation/healer-target.ts**
- :7 error string `'Healer AcquireTarget read a missing ally'` (original method)

**core/types.ts**
- :101 `EBehaviorHealer retains beam_mc directly...` (original class name)
- :173 `APassiveForcefield wrapper identity and its independent stage-clock origin.` (original class name)

**simulation/projectile-contact.ts**
- :28 `The orbital override deliberately has no DamageDoneIncr call.` (original method; code method `damageDoneIncr`)

**simulation/player-direction.ts**
- :19 `Avatar direction control runs before acceleration and even in state2.`

**simulation/projectile-boundary.ts**
- :5 `The field background clip includes a 3px stroke: Script width850.5, unlike its fill847.5.`
- :16 `Virtual boundary dispatch is also used by base Run's deflected state2.`

**core/tactical-hud.ts**
- :68 `if (controlsPaused) continue; // The bars are explicitly cleared in world state3.`

**simulation/main-effects.ts**
- :8 `A display object stores coordinates as twips and alpha as an 8.8 color transform.`
- :12 `Main ENTER_FRAME effects, independent of the world and its camera.`

**core/display-values.ts / display-transform.ts / retained-transform.ts** (Flash Player numeric emulation)
- display-values.ts:1 `Display setters: truncating, saturating signed8.8 alpha and signed32 twips.`
- display-transform.ts:4 `Float32 coefficients, signed integer twip translations and points.`
- display-transform.ts:63 `Script bounds transform each corner with the same arithmetic as a display Point.`
- display-transform.ts:105-108 `Physical player pixels → event target local → stageX/Y → reference local...returning twips`
- retained-transform.ts:19-21 `cached Number scale/rotation, float32 matrix columns and truncating position writes.`

**core/static-text-geometry.ts**
- :9-14 `Advanced StaticText Engine bounds from its declared integer-twip rectangle ... No text/glyph matrix, raster padding or Script getter enters this calculation.`
- :26 `Internal advanced-text stage gate, with an already quantized twip Point.`

**simulation/field-queries.ts**
- :71-72 `...before replacing hitTestPoint gameplay calls.`
- :91 `Player-root hitTestPoint arguments...`

**core/bitmap-blur.ts / viewer-highlights.ts** (literal AS3 filter constructor arguments)
- bitmap-blur.ts:25 `Pause bitmap blur: blur filter (2,2,2), fractional box H→V twice...`
- viewer-highlights.ts:7 `Tank highlights: glow filter (0xffffff, 0.1, 28, 28, 3, 3).`

**core/creator-alert.ts**
- :3 `Retained alert state; Timer(2000,1) is separate from ENTER_FRAME fading.`
- :25 `Dismissing leaves ENTER_FRAME attached, including while the clip is hidden.`

**core/creator-enemy-stats.ts**
- :46 `The x assignment converts through twips (NaN becomes0).`
- :73 `The suggested-stats confirmation stops at frames 1 and 12; Yes/No call play() rather than jumping to a closing frame.`

**core/creator-details.ts**
- :61 `The x/y assignment places the corner through twentieth-pixel coordinates.`

**core/upgrade-loading.ts**
- :165-166 `Tests viewer2's name, then writes viewer3.x. Do not replace this with shiftIfNamed(3): a missing viewer3 throws here.`
- :192 `removeChild(detached) throws even though the named property is still retained.`
- :211 `Root frame3/4 retain named cards...`
- :216-218 `Frame25 immediately does gotoAndPlay(3) ... Constructor/frame-script scheduling...`

**core/upgrade-motion.ts**
- :51 `SecondSetup reuses initialized offers...` (original method; code `secondSetup` in upgrade-loading.ts:103,208)

**core/creator-guide.ts**
- :23 `The tutorial uses off1, six stopped pages2..7 and an entry-time profile latch.`

**core/tank-viewer.ts**
- :115 `MOver's generic rollover copy is distinct from the attempted edit's error copy.` (original handler name)

**core/mounted-art.ts**
- :3 `The trigger resumes720; frame1 stops again after its27-frame loop.`
- :6 `Only720's leaf-only episode can be coalesced this way...`

**simulation/pickup-display.ts**
- :71-73 `Initial frame scripts run after the constructor/Main listener, before EXIT. A changed-frame goto releases the inside-ENTER constructor's extra frame1 hold; zero/one self-targets and the unscripted31-frame root retain it.`

**simulation/projectile-timelines.ts**
- :56 `The grow constructor's goto precedes frame-script polling.`

**simulation/actor-artwork.ts**
- :18 `Timelines enter BEFORE Main reads geometry/paint...`
- :37 `Inside-Main births are initialized below before EXIT.`

**simulation/actor-parents.ts**
- :122 `target.parent.localToGlobal(Position) -> receiver.globalToLocal; each Point boundary rounds.` (quotes AS3 code)

**simulation/healing.ts** (mirrors the original's try/catch layout)
- :45 `real mounts keep their actual beam_mc.`
- :70 `Full/range acquisition is inside the part-call run's try; its catch retries once.`
- :82 `This first read is inside the part-call run's try; its catch-side retry is not.`
- :94 `} // parent.localToGlobal throws into the part-call run's catch.`
- :104-105 `A trigger read is inside the part-call run's try, and its exception bypasses the standard part timer's post-trigger counter reset even when catch recovers.`

**simulation/spikes.ts**
- :12 `Seven authored emitters; one hit per Run and fifteen active calls of clip-reference memory.`
- :16 `Inherited Run calls the spike's target acquisition (master only), empty aim...`

**simulation/flak.ts**
- :7 `The flak polls the independent authored clip; paused frame15 can be missed entirely.`

**simulation/spinner.ts**
- :52 `enemyLayer_mc holds enemies and allies, but not the avatar.`

**core/tank-info.ts**
- :41 `Authored 50fps-frame easing, with the sequential entrance gates.`

**core/win-screen.ts**
- :14 `A 40-frame bitmap preparation followed by the container's authored fade.`

**core/creator-palette.ts**
- :176 `Numeric advances keep wrapping and glyph placement aligned with the authored text.`

Also soft provenance (original-method vocabulary only; reword when touching): every "virtual Setup", "base Run",
"inherited Run", "part-call run", "the constructor" comment in avatar-seeker.ts (:35, :48), homing-projectiles.ts
(:29, :50, :73, :99), behavior-targets.ts (:34), weapon-targets.ts (:7, :64), turrets.ts (:19), phasing.ts (:5),
tank.ts (:75), world.ts (:261, :276), converter.ts (:31), behavior-destinations.ts (:15), editor-history.ts (:6),
viewer-panes.ts (:55, :89), upgrade-loading.ts (:94, :102), pickup-display.ts (:125), weapons.ts (:63, :356).

---

## 2. Quirk-preservation comments (odd behaviour kept because the original did it)

- simulation/weapons.ts:218-219 `The point is passed through this.localToGlobal(Point(this.x,this.y)), so the registration offset is transformed twice. Preserve that authored quirk.`
- simulation/weapons.ts:477 `Radians + 90 are passed into the degree-based spawn API.` (radian/degree mix kept)
- simulation/weapon-targets.ts:19-20 `The ally auto cannon projects both points through the current wrapper, then adds the target's x/y again for the flight-time estimate. Keep that quirk.`
- simulation/pickups.ts:7 `including its shipped denomination quirks.`
- simulation/pickups.ts:18-19 `A nonzero remainder replaces the last five with five singles, in addition to the remainder.`
- simulation/pickups.ts:27 `Bytecode uses the five-count % 5, rather than the remaining value % 5.`
- core/protection-size.ts:3 `Largest radius from registration, including its strict-order/NaN quirks.`
- simulation/healing.ts:170 `dy is added twice, not squared; the integer conversion maps NaN to 0.`
- simulation/actor-movement.ts:112 `The length function is read rather than called; its NaN test is always false.`
- simulation/spinner.ts:34 `The degree-valued angle is passed directly to Math.cos/sin here.`
- simulation/editor-selection.ts:42-43 `... Retain its duplicated positive half-Y test.`
- simulation/editor-validation.ts:43 `Only five radii are built. Index5 is undefined/NaN, so class6 has no final radial gate.`
- simulation/infection-projectile.ts:4 `It reads x/y from the enemy array itself (NaN), so its shipped retarget loop cannot select an enemy.`
- simulation/main-effects.ts:61 `The candidate is assigned before the rounded delta is added a second time.`
- simulation/projectile-contact.ts:28 `The orbital override deliberately has no DamageDoneIncr call.`
- simulation/world.ts:1035 `Equality is intentional: two protected pushes can skip exactly50.`
- simulation/world.ts:1127-1128 `The fresh profile rolls its default-vs-server preference even though both routes reach the default tank...` (keeps a wasted RNG draw, code `this.rng.int(1, 2);` at :1129)
- simulation/sapper.ts:48, projectiles.ts:176, beams.ts:43 (keep RNG consumption until compared with original constructors)
- simulation/grow.ts:12 `Removing the bullet splices now: the live bullet iterator skips the shifted next entry.`
- simulation/weapons.ts:284 `Removing the bullet splices the live array, then the index is incremented.` (skip-next bug kept)
- simulation/pickups.ts:135 `Removals splice the live vector: the following pickup waits one frame.`
- simulation/editor-selection.ts:150 `The selected array is spliced during this index walk without rewinding.`
- simulation/repulsor.ts:22 `The first earlier contact blocks the rest of the array, rather than being skipped.`
- simulation/beams.ts:78 `The beam test uses a signed sine, so retain the asymmetric broad-phase filter.`
- simulation/beams.ts:103 `The raw enemies[index] entry is used, NOT the filtered contact actor.`
- simulation/behavior-destinations.ts:26 `The positive wrap writes another local, leaving this facing value unchanged.`
- simulation/damage.ts:47 `The life correction is empty and this branch never degrades the tank.`
- core/creator-details.ts:12 `The label tests >=2 AND >=3, making the later >=4 High branch unreachable.`
- core/creator-palette.ts:107 `The summary ignores the return values of both substr calls: preserve its trailing comma and short plurals.`
- core/creator-palette.ts:125 `The scroll divides by121 but clamps the handle to18..138; arrow steps use120px.`
- core/upgrade-screen.ts:44 `Sort each category, abbreviate3+ distinct types, retain failed substr trims.`
- core/hud.ts:17 `substr(0, -2) removes the final two characters.` (AS3 substr semantics)
- core/main-background.ts:36 `Arms5/6 deliberately repeat BB; the final arm is transparent.`
- core/main-background.ts:82 `Two identical layers are created: the layer constructor overwrites its third argument to false.`
- core/edit-slider.ts:39 `The last trigger speed is deliberately left unchanged.`
- core/viewer-navigation.ts:40 `Opening the detail view: even the last (or only) tank initially has Next enabled.`
- core/viewer-navigation.ts:88 `The authored partial-page branch is kept rather than clamping to a last index.`
- core/viewer-highlights.ts:58 `Preserve the comparisons and display signed8.8 assignments.`
- core/hotkeys.ts:104 `Preserve the String.fromCharCode fallback, including function-key labels.`
- core/upgrade-loading.ts:165-166 `Do not replace this with shiftIfNamed(3): a missing viewer3 throws here.`
- core/creator-enemy-stats.ts:13 `The save phase rounds before class multiplication; the panel rounds after; load does neither.`
- core/tank-viewer.ts:149 `The loading box's fit includes five invisible13px helpers at the extreme mount positions.`
- simulation/editor-validation.ts:7,11,12 strings `'Excedes maximum tank size'`, `'Excedes your maximum class.'`, `'Excedes max complexity.'` (original misspelling kept verbatim)

Total: 45 quirk-preservation items in 30 files.

---

## 3. Verbatim-port smell (worst files)

1. **simulation/weapons.ts** — `tickGuns`/`fireGun` are one long if-chain on ~40 raw part-ID literals (4013, 4022, 4015, 4010, 4026, 4032, 5005, 5003, 5004, 5006, 4023, 4024, 2017, 4017, 3010, 3008, 3011, 3012, 3002, 3003, 3006, 3007, 3016, 4003, 3015, 4020, 4012, 4009, 4021, 3001, 3005, 2015) with unexplained numbers (145 radius, stun 101, 26-frame delay, `[0, 4, 3, 2, 1][4 - g.burst]`, `(15 - 2*classId)*(120-gap)/120`, symbols 2440/2444); reads as the original part classes flattened into a switch.
2. **simulation/collision-sound.ts** — a bare set of 20 SWF character IDs plus three more ID lists decide sound; meaningless without the original file.
3. **simulation/world.ts** — 1483 lines; numbered-state comments, SWF IDs (`symbol: 15`, 1551), `317 * scale` with "±6340 twips", award thresholds, `rng.int(1, 2)` wasted draw, exception-flow comments mirroring the original listener structure.
4. **simulation/field-display.ts** — keyed by SWF sprite IDs (117, 1540, 1551) and original method names (AdjustBubblefieldObjects, DeathAnimPart3, PlaceAvatar, bfStartDisplay.gotoAndStop); models Flash setter read-back order.
5. **core/display-geometry.ts / core/static-text-geometry.ts / core/display-transform.ts / core/display-values.ts / core/retained-transform.ts** — a re-implementation of Flash Player display-list maths (twips, signed 8.8 alpha, float32 matrices, StaticText engine bounds, hitTestPoint mapping). Not game code copied, but unmistakably Flash.
6. **core/weapon-aim.ts** — two literal ID sets (17 + 13 IDs) described as "Constructor rotate-flag assignments"; lifted table.
7. **simulation/healing.ts** — comments map the original's try/catch blocks line by line; `dx*dx + dy*dy > 160000` and "dy added twice" quirk.
8. **core/upgrade-loading.ts** — models `viewer2`/`viewer3` named children, `gotoAndPlay(3)` at Frame25, try/catch blocks of the original callback tail.
9. **core/main-background.ts** — counter values `[2,3,4,5,10]`, 1-in-50 prune, hard-coded alpha ramp, "layer constructor overwrites its third argument".
10. **simulation/pickups.ts** — denomination algorithm described as following bytecode; magic 4..22 speed, 14, 7, `classId ** 3`.
Honourable mentions: core/creator-palette.ts (121/18..138/120 scroll), core/creator-enemy-stats.ts (suggestion formula with 0.3/0.005/0.0005 constants), simulation/tank.ts (ID lists `[4022, 4026, 4032]`, counter 240 for 4023), simulation/actor-movement.ts (`rng.int(0,1000) < 20`, 40000), core/hotkeys.ts (Flash keyCode table; legitimately needed for stored hotkey format).

No `loc1`/`_loc2_`/`param1` or register-style temporaries anywhere.

---

## 4. Embedded constants / identifiers from the original

- **Sponsor remnant**: core/pause-motion.ts:9 `btnPlayMoreGames_mc: 'Button6Out_mc'` (the sponsor "Play more games" button; also in data/hud-geometry.json, outside slice).
- **Online-submission remnant**: core/creator-dialogs.ts:51 `EMPTY_CREATOR_SUBMISSION = 'You cannot submit tanks with nothing in them...Thanks!'` (original upload copy).
- **Server tank search remnant**: simulation/world.ts:1127-1129 "default-vs-server preference ... retired search" with a kept `this.rng.int(1, 2)` draw.
- **Retired UI row**: core/settings-screen.ts:210-212 "retired lock row", still animates `'Locked_mc'`.
- **Flash runtime error code**: simulation/turrets.ts:12,15 `#1069`.
- **Original class/method names in error strings**: world-flow.ts:94 `MoveAvatarToNewBubblefieldLocation`, world-flow.ts:101 `EnemyAI.Run`, healer-target.ts:7 `Healer AcquireTarget`.
- **Original method names as identifiers**: `damageDoneIncr` (world.ts:950; projectile-contact.ts:29, spinner.ts:61, repulsor.ts:27, whip.ts:44), `adjustBubblefieldObjects` (weapons.ts:235, world.ts), `secondSetup` (upgrade-loading.ts:103,208), `bfStartDisplay` (field-display.ts), `Bubblefield` (field-visit.ts:3, field-cache.ts:15, field-runtime.ts:4, pickups error strings).
- **Original timeline instance names** (`_mc`, `_txt`) as string keys: pause-motion.ts, settings-screen.ts (`Title_mc`, `Up_mc`, `Down_mc`, `Left_mc`, `Right_mc`, `Paused_mc`, `Locked_mc`, `Music_mc`, `Sounds_mc`, `Quality_mc`, `FrameRate_mc`, `ScreenShake_mc`, `EfficientMode_mc`, `btnHotkeys_mc`, `btnBack_mc`), tank-info.ts (`TankImage_mc`, `PrimaryWeapons_mc`, `SecondaryWeapons_mc`, `PassiveWeapons_mc`, `ClassHealth_mc`, `txtArmor_txt`, `txtClass_txt`, `txtSpeed_txt`...), viewer-*.ts / tank-viewer.ts (`btnFirst_mc`, `btnPrev_mc`, `btnNext_mc`, `btnSortTanks_mc`, `btnSearchForTanks_mc`, `btnEnterTankID_mc`, `btnEnterTankCode_mc`, `btnViewLocalTanks_mc`, `btnMyAvatar_mc`, `btnCurrentPoints_mc`, `btnCreateATank_mc`, `btnMainMenu_mc`, `btnPlay_mc`, `btnSettings_mc`), simulation (`beam_mc`, `inner_mc`, `line_mc`, `whip_mc`, `bullet_mc`, `enemyLayer_mc`, `lifeBubbleLayer_mc`, `exteriorMask_mc`, `avatarUnderBubble_mc`, `effectLayer_under_mc`, `BF_over_detail_mc`, `BF_BG_mc`). `btnEnterTankID_mc`/`btnSearchForTanks_mc` are online-service remnants too.
- **SWF character IDs hard-coded**: collision-sound.ts:7-17 (26 IDs), world-display.ts:66-68 (1781, 1718, 1780), projectile-contact.ts:18,26,41 (1802, 1794), effects.ts:58,60 (1794, 1796), sapper.ts:27 (1831), projectiles.ts:169 (1809), spinner.ts:33 (1717), starburst.ts:41 (1721), beams.ts:34 (1992), healing.ts:138 (2015), weapons.ts:346 (2440/2444), world.ts:981 (15), under-avatar-size.ts:8-21 (`'1544'`, `'1543'`), constants.ts:15 (819), converter.ts:19 (`projectileArt['3009']`).
- **Original content strings** (achievement/enemy names; content, not code, but copied): world.ts:1034-1080 `'David and Goliath'`, `'Headhunter'`, `'Dogfighter'`, `'Pro Sumo'`, `'Boss Badge'`, `'Masochist'`, `'Explorer'`; tank.ts:99-100 `'SmallFighter'`, `'Pew Pew'`, `'Flittering Terror'`; world.ts:1032-1034 `'DeadHead'`, `'Fighter'`, `'HeavyMiniBoss'`; settings-screen.ts:80 `'Efficiency Mode (Slow Computers)'`.
- **`legacy2013` alias**: upgrade-offers.ts:14 (renderer alias for an old part ID).
- Version/storage: core/types.ts:363 `Profile.version: 1` (own format, ordinary). creator-save.ts:11 `CREATOR_AUTHOR = 'Soap Tank'` (new brand; test-only export).
- No salt, key, checksum, URL or endpoint in this slice.

---

## 5. Dead or vestigial code (new, beyond the known list)

- core/target-lock.ts — `disabledTargetLocks` is the only implementation; world.ts:354,508,1176,1388 call no-op hooks. Whole controller is vestigial ("A future parts pack owns this controller").
- core/settings-screen.ts:210-216 — animates the "retired lock row" `Locked_mc`.
- simulation/world.ts:1127-1129 — `this.rng.int(1, 2)` result discarded (kept only for RNG parity with a removed server search).
- core/pause-motion.ts:9 — `btnPlayMoreGames_mc` exit animation for a sponsor button.
- core/shield-art.ts:4 `legacyShieldFilm` — compatibility path for snapshots without `shieldClips`.
- core/creator-details.ts:12 — documents an unreachable `>=4 High` branch that is kept.
- Exports with no non-test caller (only tests import them): simulation/beams.ts `beamWallDistance`, simulation/designer.ts `validateBuild`, core/minimap.ts `mapPoint`, core/mounted-art.ts `massiveChargeFrame`, core/tank-viewer.ts `viewerEditWarning`, core/upgrade-screen.ts `upgradeCardMatrix`, core/creator-save.ts `CREATOR_AUTHOR`, simulation/world.ts `emptyInput` (78 tests, 0 src). Plus confirmed: field-queries.ts exports (`fieldScriptBounds`, `fieldStageShapeHit`, `fieldPlayerRootHitTestPoint`, `readFieldGeometry` unused even by tests), and field-queries.ts/mine-timelines.ts are imported by nothing in src.
- Numerous exported-but-only-locally-used types (e.g. `EditorSnapshots`, `AffordabilityReason`, `CreatorEditError`, `StoredField`, `MainFlash`, `PickupClip`, `WaveOption`, `Transit`, `FieldConnection`, `fieldConnectionKey`, `acquireWeaponTarget`, `deltaAngle` in core/math.ts is exported but only used by `toward` in the same file). Minor: could drop `export`.
- Healing/homing "Compatibility metadata" IDs: healing.ts:10,45 and homing-projectiles.ts:90 `b.targetId = tank.uid; // Compatibility metadata; the stored object owns selection.` — fields kept only for fixtures.
- core/menu-hit.ts `MenuTarget` one-member union (known).
