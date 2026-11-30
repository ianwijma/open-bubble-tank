# Tests / e2e / tools crawl — Soap Tank v2 (branch `v2`, ce9eecb)

Read-only. Scripts used: SCRATCH/scripts/*.py. Raw data: titles.json, comments.json, strlits.txt, fixture-strings.txt.

## 1. Test and describe titles

Extracted 1201 titles (test/it/describe incl. .each/.skipIf) from tests/ and e2e/.

| term | count | classification |
|---|---|---|
| retained | 229 | ORDINARY (retained-mode display / "keeps") |
| authored | 79 | PROVENANCE-ADJACENT (means "as laid out in the imported SWF timeline data"; the cleanup substituted it for "original" in fixture labels) |
| flash | 55 | FLASH JARGON (twips, constructor, frame script, ENTER/EXIT, timeline, symbol); engine vocabulary inherited from the Flash runtime |
| measured | 28 | PROVENANCE (refers to recordings from the original) except ordinary uses: profile.test:59, status.test:177, tank-bounds.test:68/116, field-display.test:314, part-snapshot.test:48 |
| reference | 22 | ORDINARY (object references) except PROVENANCE: bitmap-blur.test:32, e2e/creator-point.spec:13, e2e/creator-transform.spec:23 |
| exact | 20 | ORDINARY |
| captured | 17 | ORDINARY (bitmap capture) except actor-artwork-phase.test:69/74 where ${capture} names recording a/b |
| imported | 17 | ORDINARY (tank code import) except PROVENANCE: creator-details.test:52, pause-motion.test:27, screen-effects.test:195, upgrade-screen.test:12 |
| native | 12 | PROVENANCE (all 12) |
| mock | 9 | PROVENANCE VOCAB ("mock" = stand-in for original artwork) |
| observed | 5 | ORDINARY |
| shipped | 2 | PROVENANCE (behaviour of the shipped original) |
| source | 2 | spikes.test:55 PROVENANCE; upgrade-defaults ORDINARY |
| original / classic | 0 | — |

Additional title vocabulary (not in the term list): AS3 method names (Setup/Run/Move/TestForCollision/CreateEffect/AddLife/WipeTank/GetLength/GetDefaultTank/MoveBullet/Deactivate) 85 titles in 50 files; twip 16; constructor 16; capitalised "Script" (Script bounds) 16; frameN 19; quirk/bug-preservation 11 (listed below); KEY/DATA/TAG/CLICK 7.

### Quirk / bug-preservation / frozen titles (PROVENANCE)

- tests/actor-movement.test.ts:76 — Skittish keeps the halved fractional counter and negative countdown quirk
- tests/actor-order.test.ts:150 — destination enemy boundaries and death drops keep the outgoing-wrapper quirk
- tests/behavior-destinations.test.ts:209 — Skittish positive wrap bug retains a rear point while the negative wrap accepts its mirror
- tests/carrier-clock.test.ts:187 — engine clear and field queue clear have independent no-callback boundaries
- tests/combat-effects.test.ts:86 — both field queues register in the outgoing engine layer; arrival discards live clips
- tests/crossing-order.test.ts:113 — a cached attachment restores actor references and frozen poses into a fresh wrapper
- tests/display-geometry.test.ts:34 — geometry-tree Script traversal matches all independently frozen bounds controls
- tests/display-mask.test.ts:82 — depth-latch traversal matches the independent overlap/end/nested controls and declared Script bounds
- tests/effect-playback.test.ts:32 — retained production ${cohort}:${root.key} matches frozen root/descendant frames, correspondence and own poses
- tests/effect-playback.test.ts:184 — all frozen EXIT multi-frame retained comparisons remain covered
- tests/main-effects.test.ts:78 — Main reset adds the rounded baseline itself, including the nonzero-baseline bug
- tests/pickups.test.ts:126 — denominations preserve the small-drop distribution and large-drop remainder bug
- tests/player-clocks.test.ts:251 — arrival clears the one registered callback engine while the next layer remains empty
- tests/projectile-order.test.ts:277 — the shipped infection acquisition bug expires at setup and first Run rather than inventing a nearest target
- tests/registered-effects.test.ts:241 — queued damage-burst scale and actual clip edits survive independently of frozen registration arguments
- tests/retained-ancestry.test.ts:41 — combat ancestry age ${age} agrees with the independently frozen Points
- tests/shield-turret-reachability.test.ts:40 — a valid creator save reaches the optional local roster and a literal Balanced wave
- tests/spinner.test.ts:33 — fifth-update volley combines travel/radial velocity and retains the radian-position quirk
- tests/tactical-hud.test.ts:94 — travel advances ally HUD positions while passive artwork and pause remain frozen
- tests/tank-art.test.ts:11 — pause advances attached part, hit and forcefield artwork while gameplay and recharge remain frozen
- tests/tank-info.test.ts:51 — Info retraction preserves the literal coefficient before twip assignment
- tests/text-engine.test.ts:17 — distinct Engine controls preserve every earlier frozen Number and control key
- tests/text-engine.test.ts:33 — the measured matrix schema is frozen
- tests/text-engine.test.ts:54 — declared bounds plus measured own ancestry match genuine Engine hits and matrix getters
- tests/tutorial.test.ts:41 — the guide remains stopped during idle, firing and pause, and retains its hardcoded P text
- tests/viewer-code-flow.test.ts:70 — direct Back keeps the delete-on-requeue quirk during an unfinished outgoing fade
- tests/whip.test.ts:135 — damage precedes remembering the hit and the impact uses the authored global queue quirk
- tests/world-display.test.ts:7 — World siblings retain distinct identities; top/screen use the actual engine layer identities
- e2e/part-snapshots.spec.ts:10 — frozen class samples exclude weapons and keep their poster states
- e2e/screen-effects.spec.ts:2 — ink loops independently, centers on stage and clears through the effects engine
- e2e/screens.spec.ts:43 — tank information shows native class attributes and returns to a frozen pause

### Full flagged list per term

#### retained (229)
- tests/actor-artwork-lifetime.test.ts:77 — retained direct removal advances by object identity, including dead and array-only references
- tests/actor-artwork-lifetime.test.ts:100 — directly removed stopped rotor retains its current independently ticking child without reads
- tests/actor-artwork-lifetime.test.ts:181 — replaced avatars retained by a callback continue without gameplay RNG, timer or UID work
- tests/actor-order.test.ts:116 — rotating weapon phases use active part calls and retain mounted rotation through jam and stun
- tests/actor-order.test.ts:136 — suppression volleys retain the separate 120-call delay and five-call spacing
- tests/actor-parents.test.ts:43 — arrival unroots the old wrapper without detaching retained enemy references; revisit reparents them
- tests/actor-parents.test.ts:118 — retained artwork advances a display-only actor through direct removal without Run
- tests/actor-parents.test.ts:174 — global conversions retain cached and detached local poses separately from parent membership
- tests/attachment-membership.test.ts:29 — removed forcefield wrapper cannot contact through stale readiness or a retained clone
- tests/beam-contracts.test.ts:230 — level-zero escape still triggers a retained unparented beam; arrival does not replace it
- tests/behavior-destinations.test.ts:188 — Skittish facing boundary includes 90 degrees but rear targets retain the earlier point
- tests/behavior-destinations.test.ts:209 — Skittish positive wrap bug retains a rear point while the negative wrap accepts its mirror
- tests/behavior-targets.test.ts:181 — weapon master is sampled on acquisition and retained while its target stays parented
- tests/carrier-clock.test.ts:57 — delayed field tail resolves current names, retains request writes and the same carrier without reset
- tests/carrier-clock.test.ts:208 — live field queue retains appended requests and preserves the whole queue on a failed tail
- tests/carrier-clock.test.ts:255 — ordinary requests retain supplied coordinates, layer and rotation flag independently of later clip edits
- tests/carrier-clock.test.ts:268 — arrival Deactivate clears only a completed outgoing queue, without stopping retained carriers
- tests/clip-timeline.test.ts:55 — stopped effects retain their pose, explicit jumps execute destination scripts, and single-frame clips stay put
- tests/collapse.test.ts:54 — collapse retains frame1 at birth and its first stage, then removes120 before another shrink
- tests/collapse.test.ts:137 — field keeps its fixed center, avatar uses its retained pose and destination stays full size
- tests/combat-effects.test.ts:329 — teleporter ${type} moves the retained field through the full secondary frame
- tests/combat-statistics.test.ts:192 — collected statistic counts objects while healing retains denomination values
- tests/creator-controls.test.ts:39 — creator sliders retain shared two-frame handles and track widths
- tests/creator-details.test.ts:52 — rollover imports retain fixed registration, seven fields and the independent arrow/thumbnail masks
- tests/creator-dialog-layout.test.ts:4 — creator dialog metadata retains authored frames, input limits and device font distinctions
- tests/creator-dialog-layout.test.ts:38 — creator dialog states retain button text and positive bounds without authored contours
- tests/creator-enemy-layout.test.ts:4 — advanced enemy layout retains authored field, slider and suggestion registrations
- tests/creator-enemy-layout.test.ts:31 — confirmation metadata retains morph poses, nested text fades and independent button states
- tests/creator-enemy-stats.test.ts:34 — suggestions retain the reward discount cap, minimum speed and unrestricted life
- tests/creator-enemy-stats.test.ts:66 — manual enemy sliders retain quadratic ranges and separate integer/tenth truncation
- tests/creator-enemy-stats.test.ts:90 — enemy text changes retain fractions, clamp invalid/range values and defer trailing speed dots
- tests/creator-guide.test.ts:22 — guide declared text bounds retain their seven authored parent placements
- tests/creator-guide.test.ts:41 — new and legacy profiles default creator entry latch off and retain only a real boolean
- tests/creator-palette-rules.test.ts:74 — creator wrapping retains blank paragraphs and never splits a weapon word
- tests/creator-submission.test.ts:60 — browser name edit fallback validates only the inserted span around retained punctuation
- tests/cross-field-weapon-ownership.test.ts:77 — revisited Healer retains the old parented beam and updates it in outgoing coordinates
- tests/crossing-order.test.ts:29 — arrival in the upgrade-opening frame retains the menu and shared crossing return state
- tests/crossing-order.test.ts:53 — secondary help closes to ordinary mode without completing its retained crossing
- tests/crossing-order.test.ts:386 — direct escape/Destroy attachments retain the caller shooting gate
- tests/damage.test.ts:43 — the outermost affordable body wins over a cheaper inner body, with guns retained
- tests/damage.test.ts:73 — enemy healing restores bodies but retains debt and the previously stored minimum
- tests/editor-display.test.ts:16 — loading retains raw saved coordinates independently of clip setters
- tests/editor-drag.test.ts:92 — the half-pixel candidate threshold and positive entry delta are retained
- tests/editor-palette.test.ts:23 — palette class requirements are inclusive, and lower-class weapons retain their upper bound
- tests/editor-selection.test.ts:44 — creator X steps retain links while slider initialization averages normalized angles including ghosts
- tests/editor-selection.test.ts:68 — creator slider initialization retains empty defaults and wrapped clip angles
- tests/editor-selection.test.ts:144 — creator group drag mirrors by initial pointer side, retaining each part offset
- tests/editor-validation.test.ts:49 — setup/import snapshots, no-op acceptance and unlimited undo retain independent part copies
- tests/effect-clock.test.ts:38 — stopped collapse child retains identity and frame103 across parent wrap while its own child advances
- tests/effect-clock.test.ts:75 — production retained impact matches measured pre-registration and removed root clocks
- tests/effect-playback.test.ts:32 — retained production ${cohort}:${root.key} matches frozen root/descendant frames, correspondence and own poses
- tests/effect-playback.test.ts:184 — all frozen EXIT multi-frame retained comparisons remain covered
- tests/effect-playback.test.ts:193 — retained effect lifetimes advance while paused, detached or the upgrade menu skips World.Run, without gameplay entropy or UID allocation
- tests/field-display.test.ts:58 — first wrapper retains every authored slot, root tutorial, mask range and logo/helper identity
- tests/field-display.test.ts:129 — retained setter matrices reproduce the measured child/root width controls without rounded-width multiplication
- tests/field-display.test.ts:185 — new/cached wrappers use fresh identities and tutorial selection; cache does not retain authored slot mutations
- tests/field-display.test.ts:213 — superseded wrappers retain their own rooted pose and stage clocks; detached ancestry stops advancing
- tests/field-population.test.ts:26 — population retains every authored slot, invisible helper, mask and selected tutorial at its actual parent
- tests/field-population.test.ts:79 — pickup population uses physical object and retained pose identities rather than values or Run entries
- tests/field-population.test.ts:135 — detached wrapper reads retain actors and pickups, but exclude its actually removed lower container
- tests/field-population.test.ts:186 — effect geometry input reads the exact retained owner pose without advancing or discovering native clips
- tests/field-runtime.test.ts:106 — arrival retains destination shots, pickups and allies but clears registered effects
- tests/forcefield-lifecycle.test.ts:257 — arrival clears shield immunity and its callback but retains the attached film and its clock
- tests/glow-filter.test.ts:10 — box kernels retain fractional edge quantization, no-op axes and the255px cap
- tests/healer-lifecycle.test.ts:112 — a queued dead patient has an empty display, so its beam retains contact count without AddLife
- tests/healer-target.test.ts:110 — allied Healer retains injured or overfull avatar without rolling; empty allies retain a full avatar
- tests/healer-target.test.ts:122 — allied scan excludes index zero and can retain the final self candidate
- tests/healer-target.test.ts:203 — a retained overfull patient is not treated as full-health equality
- tests/healer-target.test.ts:262 — beam retains a direct patient and projects its parent independently of roster UID lookup
- tests/healer-target.test.ts:276 — range includes the 400px squared boundary and a failed range check retains its fire counter
- tests/homing-projectiles.test.ts:54 — orbital Setup with no target retains rotation but initializes horizontal movement
- tests/homing-projectiles.test.ts:150 — orbital interception samples retained movement before tank contact and leaves the intercepting shot intact
- tests/hud.test.ts:54 — weapon rows retain first mount order, first counter and native short names
- tests/live-actor-behaviors.test.ts:140 — Healer retains its beam/patient owner and writes the post-run patient destination
- tests/live-actor-behaviors.test.ts:158 — destination behavior retains an outgoing ally and uses current-wrapper population through travel
- tests/main-background.test.ts:7 — Main shape356 retains its authored gradient matrix and duplicate end stops
- tests/main-effects.test.ts:14 — Main shake retains each third-frame sample and the double addition
- tests/main-effects.test.ts:57 — active shakes reject replacements; disable retains an active duration at the baseline
- tests/main-effects.test.ts:86 — Main setters retain twip coordinates and fixed8 alpha rather than ideal floating-point values
- tests/main-effects.test.ts:104 — flash fill alpha is separate from its twenty-stage-frame fade; overlaps retain their births
- tests/main-effects.test.ts:167 — stage uses selected FPS, limits catch-up and retains real elapsed time for Timer callbacks
- tests/main-effects.test.ts:230 — Apocalypse rejects pause and retains independent Main flashes through its completion crossing
- tests/menu-hit.test.ts:13 — pointer targets retain identity across frame probes while distinguishing inert wrappers
- tests/menu-hit.test.ts:23 — procedural buttons reject empty bounding-box corners but retain their painted ellipse centers
- tests/minimap.test.ts:16 — authored map layouts retain their sizes, registration points and cell spacing
- tests/mock-part-animation.test.ts:38 — Sapper retains its late pale-pellet transform and Carrier loops before its burst tail
- tests/mock-part-animation.test.ts:56 — body clusters retain authored travel, angles, independent children and long loops
- tests/mock-projectile.test.ts:80 — mock painted contours and collision update together when a retained shot moves or scales
- tests/npc-deactivation.test.ts:151 — allied lethal damage plays death, omits drops/infection and retains hostile primary death mines
- tests/part-snapshot.test.ts:28 — fresh posters honor independent stopped descendants and retain placement metadata
- tests/part-unlocks.test.ts:25 — creator palette, save validation and viewer loading share the retained list while current-level budgets stay in force
- tests/part-unlocks.test.ts:91 — retained Radar stays unlocked but its cached tier excludes it from lower-tier default offers
- tests/part-unlocks.test.ts:117 — real world upgrades unlock before offers and retain Radar through two damaging downgrades
- tests/pause-motion.test.ts:44 — Info shares the current parent alpha, fades the title/play, and retracts the retained buttons
- tests/phasing.test.ts:64 — a constructor-started Phasing cycle retains partial alpha instead of deriving it from actor age
- tests/phasing.test.ts:76 — Phasing retains fixed-point residue through its complete windows and counter reset
- tests/pickup-display.test.ts:190 — uncleared outgoing wrapper retains life children; revisit creates a fresh empty life layer
- tests/pickup-playback.test.ts:5 — retained pickup pose advances through pause and UID/Run edits instead of holding frame1
- tests/pickup-playback.test.ts:30 — ${cohort} ${label}: retained root and native child checkpoint replay
- tests/player-clocks.test.ts:39 — manual triggers precede combat, cooldowns follow it, and HUD retains the interface snapshot
- tests/player-clocks.test.ts:119 — auto cannon acquires after its first attempt and retains the last equally close target
- tests/player-clocks.test.ts:288 — enemy launcher retains its six-call burst delay after the first complete burst
- tests/player-clocks.test.ts:370 — shield and Massive Cannon retain their part counters; jam can suppress a new launcher timer independently of the shared timer
- tests/profile.test.ts:86 — creator saves fresh IDs, preserves previous designs, and awards after three retained custom tanks
- tests/profile.test.ts:107 — creator medal counts retained custom designs and excludes builtin library duplicates
- tests/progression-order.test.ts:116 — secondary-help Close selects ordinary mode while retaining the pending field attachment
- tests/projectile-birth-display.test.ts:116 — turret damping reads its displayed preceding distance while retaining Number motion
- tests/projectile-boundary.test.ts:237 — deflecting an Apocalypse fuse bypasses its collapse poll but retains its movement-enabled wall test
- tests/projectile-boundary.test.ts:283 — a turret retains a dead attached owner until its actual parent is removed
- tests/projectile-bounds.test.ts:115 — beam overrides resize line/mask and relocate the cap while retaining their offsets
- tests/projectile-bounds.test.ts:148 — beam Script bounds retain the entire masked strip, then rotate/scale all leaves
- tests/projectile-bounds.test.ts:229 — retained child poses drive transformed Script bounds
- tests/projectile-display-motion.test.ts:49 — deflected movement quantizes each display write without rounding the retained vector
- tests/projectile-geometry.test.ts:33 — basic and scaled shells retain authored strokes, dimensions, offset and palette
- tests/projectile-geometry.test.ts:54 — seeker and orbital roots retain their distinct bubble clusters and transparent Script helper
- tests/projectile-geometry.test.ts:97 — known empty mine frames differ from unknown geometry and retained poses override active age
- tests/projectile-geometry.test.ts:133 — morph drawing follows the child ratio while Script bounds retain declared start bounds
- tests/projectile-order.test.ts:78 — ordinary contacts sample before movement and callbacks retain the contact position
- tests/projectile-target-ownership.test.ts:69 — friendly seeker retains a physically contained target missing from the raw array
- tests/projectile-timelines.test.ts:55 — Whip root31 and main child30 retain independent playback, including across parent seek
- tests/projectile-timelines.test.ts:73 — Sapper stopped roots retain advancing children and a frame switch replaces only removed depths
- tests/projectile-timelines.test.ts:104 — empty retained frames remove fallback pixel contact and rectangle geometry
- tests/protection-size.test.ts:60 — live sizing uses current gun angle, scale and retained Script bounds, not stored radius
- tests/protection-size.test.ts:71 — forcefield uses a fresh full-design clone, cached initial sizing and independent retained part clips
- tests/registered-effects.test.ts:68 — queued effect arguments retain Number precision until CreateEffect writes the clip position
- tests/registered-effects.test.ts:145 — a callback-created effect is retained and waits until the next completion snapshot
- tests/retained-ancestry.test.ts:172 — crossing movement reads the retained next detail marker, not scalar map targets
- tests/roster-identity.test.ts:149 — a tank retains its imported birth DATA even when its live code metadata is replaced
- tests/sapper-retention.test.ts:80 — Sapper mount retains its exact shot, including a queued-dead shot before removal
- tests/sapper-retention.test.ts:119 — crossing Sapper trigger retains a raw declined birth and retries the next ready trigger
- tests/sapper.test.ts:203 — sapper contains check retains dead-but-attached masters and removes after actual detachment
- tests/screen-effects.test.ts:195 — imported screen metadata retains independent lifetimes and authored fading opacity
- tests/script-twip-bounds.test.ts:44 — all eight independently measured field scale widths retain leaf-before-union rounding
- tests/script-twip-bounds.test.ts:68 — AssetPack retained clip boundary uses exact twips without mutating shared placements
- tests/seeker-mines.test.ts:228 — ordinary layer wrappers clean up on removal, retain spawn coordinates for cap effects, and use ally artwork
- tests/settings-motion.test.ts:4 — pause settings use sequential local-Y gates, same-frame setters and retained exit positions
- tests/settings-session.test.ts:26 — a menu instance retains its selector while a newly constructed menu reads the saved rate
- tests/shape-contact.test.ts:25 — zero-alpha children still contact through retained transforms, but masks do not hit independently
- tests/shape-contact.test.ts:69 — hidden and alpha-zero tank parts retain contact while removed parts do not
- tests/shape-contact.test.ts:124 — infection retains independent scripted child phases and shares a stable stage-clock tree
- tests/shape-contact.test.ts:151 — nested contact transforms retain anisotropic rotation instead of multiplying scalar maxima
- tests/spawner-setup.test.ts:35 — each spawner retains its Setup fighter across roster growth and repeated shots
- tests/special-projectiles.test.ts:77 — Starburst fuse counts subtype movement updates and fresh fragments retain no parent state
- tests/special-projectiles.test.ts:319 — two Sapper mounts each retain one shot and respawn independently after removal
- tests/special-projectiles.test.ts:338 — Spinner weapon retains ordinary aiming rather than its authored fixed mount angle
- tests/spinner.test.ts:33 — fifth-update volley combines travel/radial velocity and retains the radian-position quirk
- tests/status.test.ts:69 — forcefield blocks sticky and jam callbacks, while infection retains its own callback
- tests/tactical-hud.test.ts:66 — stun retains passive artwork, jam clears it, and dying enemies drop their readout
- tests/tactical-hud.test.ts:83 — ally snapshots retain fixed HUD size and include newly summoned units without moving older rings twice
- tests/tank-art.test.ts:55 — transit advances avatar, both populations and retained inactive artwork without avatar Run
- tests/tank-bounds.test.ts:104 — retained legacy shield scalars cannot expand Script bounds after physical removal
- tests/tank-bounds.test.ts:116 — forcefield measurement includes both its uncut clip and retained mask
- tests/tank-viewer-layout.test.ts:41 — viewer lookup retains all authored sort poses and clamps one-frame button states
- tests/tank-viewer-layout.test.ts:93 — viewer warning retains separate triangle hole, mark paint and authored registration
- tests/tank-viewer.test.ts:21 — offline viewer lists retain builtin order, matching mode and the first stable ID
- tests/tank-viewer.test.ts:95 — viewer gates use current level while class reason labels retain the stored profile readout
- tests/tank-viewer.test.ts:137 — viewer equipment abbreviations count distinct IDs per category and retain numeric ID order
- tests/text-engine.test.ts:81 — bounded composed shear/reflection and singular point/line controls retain class-specific dispatch
- tests/turret-home.test.ts:75 — direct retained turret aiming converts its actual detached layer separately from the mount
- tests/turret-home.test.ts:134 — turret trigger retains the existing rotation and does not poll a completed target
- tests/turret-home.test.ts:149 — rejected turret birth retains an unparented constructor object without Setup pose or home
- tests/turrets.test.ts:128 — rebuilding after losing the last turret retains the previous hit and creates a new pair
- tests/tutorial.test.ts:41 — the guide remains stopped during idle, firing and pause, and retains its hardcoded P text
- tests/under-avatar-size.test.ts:72 — normal World binds sizing before its first request and retains exact metadata input
- tests/upgrade-loading-art.test.ts:5 — loading, ready and child frames retain named viewers and the offstage loader
- tests/upgrade-loading.test.ts:193 — retained unsaved creator return and ordered removal (creator return / second setup / attachment completion)
- tests/upgrade-loading.test.ts:312 — root/loading state is independent of retained motion
- tests/upgrade-motion.test.ts:15 — UpgradeMenu retained presentation clock
- tests/upgrade-motion.test.ts:106 — steady closing writes forty times, retains signed alpha and finishes one frame later
- tests/upgrade-motion.test.ts:189 — a retained viewer updates before the closing completion callback
- tests/upgrade-motion.test.ts:207 — the retained bitmap-history seam leaves the first transparent reverse slot unchanged
- tests/upgrade-screen.test.ts:82 — card contours retain the separate preview and weapon panels rather than filling their gap
- tests/viewer-code-flow.test.ts:6 — code entry retains card previews through their independent deletion fade and rebuilds page one
- tests/viewer-fades.test.ts:4 — viewer show/hide queues change input only on Update and retain signed8.8 fade values
- tests/viewer-highlights.test.ts:23 — Setup replaces preview filters and warning alpha but retains the slot line latch until an exit/reentry
- tests/viewer-highlights.test.ts:75 — caution retains signed display-alpha residue and freezes during suspended steps
- tests/viewer-panes.test.ts:6 — local/code provenance stays with retained panes through detail fades and changes only on fresh setup
- tests/viewer-panes.test.ts:20 — detail reparents one retained preview while the other cards keep fading previews until deletion
- tests/viewer-panes.test.ts:38 — Back constructs fresh cards at alpha0 and retains the old detail through its own fade
- tests/viewer-rejections.test.ts:5 — rejection metadata retains the authored91-frame independent alpha tracks and placement
- tests/viewer-rejections.test.ts:33 — repeated rejections retain separate messages, clocks and stable lifetime snapshots
- tests/viewer-storage.test.ts:41 — viewer save suppresses matching geometry under a different ID but retains distinct designs sharing an ID
- tests/wave-selection.test.ts:38 — repeated KEY selection rejects the previous index while retaining every retry draw
- tests/weapon-aim.test.ts:36 — Repulsor, Seekers, Whip and Rockets retain the base heavy-class AvatarAim instead of treating every secondary as fixed
- tests/weapon-targets.test.ts:191 — a retained target object is not replaced by a same-UID clip in another field
- tests/whip.test.ts:79 — primary child registration points use retained child frame and composed authored transform
- tests/whip.test.ts:199 — missing owners retain their last position until authored expiry
- tests/win-lifecycle.test.ts:60 — new win waits for the next cohort, shares catch-up, and retains stopped Run tail and art
- tests/win-lifecycle.test.ts:144 — Continue restores the shared saved mode, backgrounds and retained progression/world flags
- tests/win-screen.test.ts:21 — win retains the authored active controls and static title while omitting retired promotion
- tests/world-display.test.ts:7 — World siblings retain distinct identities; top/screen use the actual engine layer identities
- tests/world-layer.test.ts:24 — retained collapse age ${age} matches measured method getter words and quantized Points
- tests/world-motion.test.ts:48 — actual next copies and mask results retain the declared constructor-only setup boundary
- tests/world.test.ts:115 — visited enemies retain position and damage; cleared fields remain reachable
- e2e/actor-artwork.spec.ts:4 — retained actor mounts keep clock, paint, contact and identity through cache/removal
- e2e/bubble-buster.spec.ts:2 — Buster retains pose and dispatches virtual deflected walls
- e2e/collapse.spec.ts:15 — collapse retains its field pivot, separate layers and isolated knockout composition
- e2e/creator-alert.spec.ts:9 — creator restores empty-save alert, retained fade and fresh name defaults
- e2e/creator-control-components.spec.ts:2 — creator controls retain button state, hold boundaries and slider handle geometry
- e2e/creator-coordinate-state.spec.ts:10 — creator retains fractional saved coordinates through display, nudge, drag release and undo
- e2e/creator-details-art.spec.ts:4 — creator detail thumbnails shrink once and retain independent preview and clip lifetimes
- e2e/creator-enemy-sliders.spec.ts:3 — mapped enemy sliders retain their scaling, cursor position and cancellation
- e2e/creator-palette.spec.ts:105 — locked creator rows retain both alpha factors and clean up their wheel listener
- e2e/creator-part-details.spec.ts:5 — creator part details retain authored text, masked thumbnail and hover lifecycle
- e2e/creator-release-adapters.spec.ts:95 — accepted center no-op after marquee retains its earlier Undo entry
- e2e/creator-text.spec.ts:72 — creator device-font text retains paragraphs, color and inline advances
- e2e/crossing.spec.ts:3 — crossing renders both live field populations and retains the destination
- e2e/effect-ownership.spec.ts:2 — effects follow actual parents and retain same-ID objects across reparent
- e2e/healer-lifecycle.spec.ts:3 — Healer beams retain homes while dead patients lose their paint
- e2e/lower-effect-paint.spec.ts:6 — lower effects follow their actual field mask and retain identity through reparenting
- e2e/main-menu.spec.ts:2 — menu retains intro countdown, parent fades and 31-frame action guard
- e2e/menu-pointer.spec.ts:7 — menu picks shape contours, dispatches release actions once and retains keyboard access
- e2e/music-lifecycle.spec.ts:6 — music distinguishes new menus from retained settings and creator/viewer visits
- e2e/npc-deactivation.spec.ts:4 — NPC death contact and boundary exits retain ordered final callbacks and sound events
- e2e/orbital-width.spec.ts:2 — orbital launch uses live Script width and shared retained status poses
- e2e/pause-flow.spec.ts:2 — pause and Info retain one layer and share their transition frames
- e2e/pause-layout.spec.ts:28 — pause retains authored raster extents, caption geometry and root paint beneath its bitmap
- e2e/pickup-ownership.spec.ts:3 — pickups render physical child order and retain identity through Run mutations
- e2e/projectile-clocks.spec.ts:2 — Whip Grow and Flak retain stage clocks through pause
- e2e/settings-screen.spec.ts:72 — paused settings retain row identities and gate hotkeys on the shared stage
- e2e/shield-ownership.spec.ts:2 — shield mounts retain independent artwork and callback ownership
- e2e/svg-masks.spec.ts:4 — SVG masks retain grouped fill geometry and nested transforms
- e2e/turret-protection.spec.ts:2 — turret shields follow owner polling and retain old hit instances
- e2e/under-avatar-paint.spec.ts:11 — under-avatar paint follows retained poses and releases obsolete projections
- e2e/upgrade-loading.spec.ts:11 — missing class-three level-one default retains loading and stable offstage previews
- e2e/viewer-art-components.spec.ts:4 — viewer artwork components retain stage jobs, field transforms and button states
- e2e/viewer-navigation.spec.ts:4 — viewer navigation retains route-specific button state and same-tank refreshes
- e2e/viewer-panes.spec.ts:2 — viewer reparents the selected preview and retains fading card/detail lifetimes
- e2e/weapon-targets.spec.ts:2 — mounted guns retain separate targets and fire the preceding aim on ally-count retarget

#### reference (22)
- tests/actor-artwork-lifetime.test.ts:77 — retained direct removal advances by object identity, including dead and array-only references
- tests/actor-parents.test.ts:43 — arrival unroots the old wrapper without detaching retained enemy references; revisit reparents them
- tests/bitmap-blur.test.ts:32 — the scalar fractional box matches the reference grids with two recorded mixed-RGB rounding differences
- tests/carrier-clock.test.ts:82 — removed and discarded carriers keep their construction clocks while referenced
- tests/crossing-order.test.ts:113 — a cached attachment restores actor references and frozen poses into a fresh wrapper
- tests/crossing-order.test.ts:251 — a cache alias reparents the actor without erasing older array references or its new callback
- tests/display-geometry.test.ts:132 — runtime masks stay geometric references across separate parents and are excluded as ordinary content
- tests/display-mask.test.ts:115 — runtime reference masks reproduce every measured assignment/reparent/removal phase
- tests/field-display.test.ts:284 — transit sizes the captured old under-bubble and latest next, then promotion preserves that reference
- tests/healer-lifecycle.test.ts:199 — raw acquisition reads deactivated NPC data instead of filtering it, while held references return first
- tests/homing-projectiles.test.ts:212 — base Run refreshes collision avatar before Move while steering keeps the detached target reference
- tests/homing-projectiles.test.ts:248 — explicit home and target references survive same-UID replacements and a cached home parent
- tests/sapper-retention.test.ts:163 — Sapper contains checks physical field membership despite an old array reference
- tests/seeker-mines.test.ts:201 — each seeker layer has its own seven-reference cap and its oldest shot skips Run
- tests/settings-session.test.ts:84 — legacy rates migrate without pretending that a lost90FPS preference can be recovered
- tests/upgrade-loading.test.ts:93 — the level-two class2 reference set fills Nimble / Heavy Seeker / Punisher in order
- tests/upgrade-offers.test.ts:70 — adjacent slots keep class order and offline fallback consumes preference rolls without randomizing defaults
- tests/weapon-targets.test.ts:126 — dead but attached targets remain referenced until the parent detaches
- e2e/creator-point.spec.ts:13 — creator reference DPR${dpr}
- e2e/creator-transform.spec.ts:23 — creator transform reference DPR${dpr}
- e2e/mock-part-motion.spec.ts:3 — all31 referenced parts keep their moving timelines
- e2e/settings-session.spec.ts:19 — live FPS, saved preference and menu-instance selection keep their separate lifetimes

#### flash (55)
- tests/actor-artwork-lifetime.test.ts:123 — raw array replacements and physical reattachment are neither constructor nor clock ownership
- tests/actor-artwork-phase.test.ts:69 — actor phases ${capture}: constructor reads precede initial scripts
- tests/actor-artwork-phase.test.ts:149 — the world update reads entered geometry; final own Y reaches the pending frame script
- tests/actor-movement.test.ts:19 — translation stores twips before applying the preceding turn and damps force by whole-vector length
- tests/actor-parents.test.ts:33 — active field parent conversion covers both populations and Point twips
- tests/actor-parents.test.ts:162 — localToGlobal rounds float32 rotated Point coordinates to nearest even twips
- tests/art-clip.test.ts:66 — a recursive supplied display list is bounded instead of exhausting the stack
- tests/art-clip.test.ts:108 — timeline retirement preserves a non-wrap frame rather than resetting every removed child to1
- tests/art-clip.test.ts:146 — frame scripts visit current render children after entry/removal, preserving their forward draw order
- tests/behavior-destinations.test.ts:42 — Wall Flower constructors own ordered inclusive rolls and independent clocks
- tests/clip-timeline.test.ts:20 — the mirrored cluster branches by its current Y only at its authored frame scripts
- tests/creator-enemy-stats.test.ts:81 — enemy handle inverse uses twips without changing the stored manual value
- tests/effect-clock.test.ts:67 — plain root constructors do not erase the descendant stop action
- tests/effect-playback.test.ts:213 — line graphics belong to the constructor named child and replacement/reads never repeat a drawing call
- tests/effect-projection.test.ts:79 — projection has no timeline/entropy/registration side effects and detached layers stop painting
- tests/field-display.test.ts:475 — World collapse keeps repeated getter arithmetic through119 updates and position setters read back twips
- tests/glow-filter.test.ts:17 — filter padding follows repeated-pass growth with twip truncation before outward pixel rounding
- tests/live-actor-behaviors.test.ts:35 — World translates with preceding rotation and twips before updating behavior destinations
- tests/live-actor-behaviors.test.ts:105 — factory interleaves registered behavior Setup draws and duplicate constructor draws
- tests/main-effects.test.ts:86 — Main setters retain twip coordinates and fixed8 alpha rather than ideal floating-point values
- tests/main-effects.test.ts:104 — flash fill alpha is separate from its twenty-stage-frame fade; overlaps retain their births
- tests/main-effects.test.ts:194 — Massive completion requests gated shake then flash before spawning, with full birth alpha
- tests/main-effects.test.ts:230 — Apocalypse rejects pause and retains independent Main flashes through its completion crossing
- tests/main-menu.test.ts:61 — numeric registrations preserve authored placement/scale and stable symbol identities
- tests/menu-hit.test.ts:5 — menu picking inverts full twip matrices, including rotated nonuniform scales
- tests/mock-part-animation.test.ts:48 — all body roots keep their timelines, including three static base variants
- tests/mounted-art.test.ts:57 — charge artwork uses the shared mounted timeline and removes particles on frame27
- tests/pause-motion.test.ts:27 — pause imports the authored button registrations, scale and native symbols
- tests/pause-motion.test.ts:83 — position assignments saturate signed twips and normalize nonfinite values
- tests/pause-motion.test.ts:93 — pause retraction preserves a parked button at its authored twip coordinate
- tests/phasing.test.ts:64 — a constructor-started Phasing cycle retains partial alpha instead of deriving it from actor age
- tests/phasing.test.ts:122 — each Phasing constructor consumes one draw for an independent integer counter
- tests/projectile-boundary.test.ts:132 — Apocalypse uses stroke-inclusive BF_BG Script width and its constructor miss exemption
- tests/projectile-bounds.test.ts:207 — unknown-symbol fallback bounds cover procedural mine/turret strokes and rotated beam
- tests/projectile-display-motion.test.ts:20 — ${kind} movement reads the preceding twip pose instead of accumulating subpixel residue
- tests/projectile-target-ownership.test.ts:96 — ${kind} Setup aims at the transformed cached hit detail through twip Point conversion
- tests/projectile-timelines.test.ts:36 — Grow constructor chooses rounded1..20 before the inherited frame1 callback
- tests/registered-effects.test.ts:92 — immediate CreateEffect applies signed twip setters before attachment
- tests/screen-effects.test.ts:173 — collapse completion starts escape before creating its immediate screen flash
- tests/script-twip-bounds.test.ts:68 — AssetPack retained clip boundary uses exact twips without mutating shared placements
- tests/seeker-mines.test.ts:166 — idle timelines reroll at frame40, arm at41, stop at55, and continue while simulation is paused
- tests/spawner-setup.test.ts:17 — spawner Setup chooses after acquisition and before the following Phasing constructor
- tests/status.test.ts:199 — forcefield impact returns to idle and broken/rearm clips follow the authored frame scripts
- tests/tank-info.test.ts:51 — Info retraction preserves the literal coefficient before twip assignment
- tests/turret-home.test.ts:149 — rejected turret birth retains an unparented constructor object without Setup pose or home
- tests/upgrade-loading.test.ts:24 — UpgradeLoadingState slot initialization (constructor / second setup)
- tests/upgrade-loading.test.ts:25 — constructor preserves three authored identities before the index0 sentinel exists
- tests/weapon-targets.test.ts:246 — primary Setup acquisition is interleaved with later behavior constructors
- tests/world-motion.test.ts:48 — actual next copies and mask results retain the declared constructor-only setup boundary
- tests/world.test.ts:270 — all parts have linked artwork symbols and all built-in parts exist
- e2e/main-effects.spec.ts:3 — Main moves canvas and interface together and flashes fade after viewport unmount
- e2e/main-effects.spec.ts:95 — upgrade capture includes current flash paint before RAF presentation
- e2e/mock-part-motion.spec.ts:3 — all31 referenced parts keep their moving timelines
- e2e/special-projectiles.spec.ts:2 — special projectiles use fresh shots, timeline phases and stopped state artwork
- e2e/viewer-sort-statistics.spec.ts:4 — viewer sort and statistics widgets keep their timelines and rollover descriptions

#### measured (28)
- tests/actor-artwork-lifetime.test.ts:140 — before-ENTER and inside-ENTER construction preserve the measured 1/2/3 and 1/1/2 cohorts
- tests/carrier-clock.test.ts:30 — constructed parentless carriers match all 70 measured before-ENTER cohort poses and keep wrapping
- tests/display-mask.test.ts:93 — authored visibility follows the measured hidden-mask versus hidden-target controls
- tests/display-mask.test.ts:115 — runtime reference masks reproduce every measured assignment/reparent/removal phase
- tests/effect-clock.test.ts:75 — production retained impact matches measured pre-registration and removed root clocks
- tests/field-display.test.ts:129 — retained setter matrices reproduce the measured child/root width controls without rounded-width multiplication
- tests/field-display.test.ts:314 — the resolved sizing seam executes synchronously and height observes the width result without measuring a changed avatar
- tests/part-snapshot.test.ts:48 — poster Y branches stay separate from the stopped class measurement pose
- tests/profile.test.ts:59 — class is a pixel area measurement with inclusive thresholds
- tests/retained-ancestry.test.ts:55 — separate fractional Main and actual detach preserve measured Point results
- tests/retained-ancestry.test.ts:106 — field Point inverses preserve measured boundary losses: ${phase}/${age}
- tests/retained-ancestry.test.ts:131 — avatar detail and parent Position remain distinct at measured rotation${rotation}
- tests/script-twip-bounds.test.ts:44 — all eight independently measured field scale widths retain leaf-before-union rounding
- tests/status.test.ts:177 — forcefield regeneration measures twenty damaged frames rather than tank age
- tests/tank-bounds.test.ts:68 — hidden and transparent parts still measure, while detached and removed parts do not
- tests/tank-bounds.test.ts:116 — forcefield measurement includes both its uncut clip and retained mask
- tests/text-engine.test.ts:33 — the measured matrix schema is frozen
- tests/text-engine.test.ts:54 — declared bounds plus measured own ancestry match genuine Engine hits and matrix getters
- tests/under-avatar-size.test.ts:29 — all 29 measured setter phases match exact binary getters and effective matrix words
- tests/world-layer.test.ts:24 — retained collapse age ${age} matches measured method getter words and quantized Points
- tests/world-motion.test.ts:11 — public World ${phase} movement and receiver bridge match measured camera calls
- tests/world-motion.test.ts:29 — attached Point arithmetic matches all400 measured camera receiver rows, including masks and fractional Main
- tests/world-motion.test.ts:36 — measured camera outcome distinguishes the physical bridge from independent scalar accumulation
- e2e/creator-point.spec.ts:15 — public drag exports match five measured gestures
- e2e/creator-point.spec.ts:74 — public palette placements match the measured fractional exports
- e2e/creator-release-order.spec.ts:96 — ${outside ? 'outside' : 'inside'} marquee ${control} release and click recovery match the measured codes
- e2e/creator-release-order.spec.ts:138 — target mouse-up, stage release, layering click and palette rebind keep the measured order
- e2e/creator-transform.spec.ts:25 — slider gestures and saved codes match eight measured exports

#### captured (17)
- tests/actor-artwork-phase.test.ts:69 — actor phases ${capture}: constructor reads precede initial scripts
- tests/actor-artwork-phase.test.ts:74 — actor phases ${capture}: ${mode} exposes actual ENTER/EXIT and birth holds through550
- tests/bitmap-blur.test.ts:91 — full opaque captures restore exactly, stay unchanged while idle, and keep a bounded19-frame history
- tests/collapse.test.ts:12 — Apocalypse captures radial orientation, screen registration, scale and Main offset once
- tests/field-display.test.ts:239 — under-avatar sizing captures detail radius, width-before-height and rejects unresolved geometry
- tests/field-display.test.ts:284 — transit sizes the captured old under-bubble and latest next, then promotion preserves that reference
- tests/sapper-retention.test.ts:151 — Sapper master is the captured object, independent of a same-UID array replacement
- tests/stage-capture.test.ts:40 — owned stage capture preparation
- tests/stage-capture.test.ts:41 — fresh capture reads model changes before a scheduled draw, without changing default capture
- tests/stage-capture.test.ts:107 — missing base never triggers preparation or allocates a capture surface
- tests/stage-capture.test.ts:123 — a released layer is neither prepared nor copied later in the same capture
- tests/stage-capture.test.ts:170 — layers added while preparing wait until a later capture
- tests/upgrade-menu.test.ts:7 — one captured bitmap and its clock survive child visits and reverse before completion
- e2e/creator-palette.spec.ts:3 — creator rows preserve row paint, fractional scrolling and capture cleanup
- e2e/main-effects.spec.ts:95 — upgrade capture includes current flash paint before RAF presentation
- e2e/pause-bitmap.spec.ts:2 — pause captures once, holds through settings and Info, and reverses its bitmap history
- e2e/win-lifecycle.spec.ts:3 — win captures before completion, shares stopped World frames and releases its lifetime

#### shipped (2)
- tests/actor-movement.test.ts:160 — the shipped GetLength property read keeps outer-ring wandering unbiased
- tests/projectile-order.test.ts:277 — the shipped infection acquisition bug expires at setup and first Run rather than inventing a nearest target

#### exact (20)
- tests/actor-movement.test.ts:192 — safety lookahead keeps the exact scaled radius boundary and sticky speed
- tests/behavior-destinations.test.ts:110 — Wall Flower arrival includes the exact radius and advances one degree in either direction
- tests/bitmap-blur.test.ts:91 — full opaque captures restore exactly, stay unchanged while idle, and keep a bounded19-frame history
- tests/combat-effects.test.ts:153 — burst damage and its clip share the emitter center and exact 145px radius
- tests/combat-effects.test.ts:352 — rocket drawing follows immediate registration and targets that exact constructed child
- tests/combat-statistics.test.ts:73 — removal preserves death queue order and checks each exact counter before detaching
- tests/combat-statistics.test.ts:96 — David and Goliath uses exact HeavyMiniBoss and the avatar level at removal
- tests/combat-statistics.test.ts:111 — protected outside checks can skip exactly50, so later removals do not grant Pro Sumo
- tests/combat-statistics.test.ts:260 — Explorer triggers at exactly the hundredth cache-miss attachment, not revisits or later counts
- tests/creator-details.test.ts:30 — catalog details keep their damage strings and decode quoted flavor text exactly once
- tests/editor-palette.test.ts:10 — palette cost checks include their exact remaining-budget and complexity boundaries
- tests/field-population.test.ts:186 — effect geometry input reads the exact retained owner pose without advancing or discovering native clips
- tests/roster-identity.test.ts:122 — roster lookup returns the first exact match in lexicographic KEY order
- tests/sapper-retention.test.ts:80 — Sapper mount retains its exact shot, including a queued-dead shot before removal
- tests/script-twip-bounds.test.ts:68 — AssetPack retained clip boundary uses exact twips without mutating shared placements
- tests/under-avatar-size.test.ts:29 — all 29 measured setter phases match exact binary getters and effective matrix words
- tests/under-avatar-size.test.ts:72 — normal World binds sizing before its first request and retains exact metadata input
- tests/upgrade-offers.test.ts:58 — GetDefaultTank takes the last exact local avatar, never under-budget or mismatched-tier substitutes
- tests/viewer-storage.test.ts:25 — save identity checks exact author/name and every ordered part field
- e2e/upgrade-defaults.spec.ts:13 — exact upgrade defaults use newest saved avatars independently of enemy sources

#### authored (79)
- tests/catalog-descriptions.test.ts:22 — part prose decodes quote escapes once and preserves authored wording
- tests/clip-timeline.test.ts:20 — the mirrored cluster branches by its current Y only at its authored frame scripts
- tests/combat-effects.test.ts:122 — teleport uses both authored registration endpoints, boundary clamp, one-per-frame gate and slot swaps
- tests/creator-dialog-layout.test.ts:4 — creator dialog metadata retains authored frames, input limits and device font distinctions
- tests/creator-dialog-layout.test.ts:38 — creator dialog states retain button text and positive bounds without authored contours
- tests/creator-enemy-layout.test.ts:4 — advanced enemy layout retains authored field, slider and suggestion registrations
- tests/creator-enemy-stats.test.ts:106 — suggestion confirmation stops at authored frames and resumes the existing position
- tests/creator-guide.test.ts:5 — creator tutorial keeps six authored pages, offscreen initial Back, and its parent offset
- tests/creator-guide.test.ts:22 — guide declared text bounds retain their seven authored parent placements
- tests/creator-palette-rules.test.ts:85 — palette caption uses authored character advances and stays on one line
- tests/display-geometry.test.ts:122 — authored hidden masks block while hidden ordinary targets keep geometry
- tests/display-mask.test.ts:93 — authored visibility follows the measured hidden-mask versus hidden-target controls
- tests/effect-playback.test.ts:247 — completion uses authoritative native frame/count while compatibility ages and durations can no longer fake readiness
- tests/field-display.test.ts:58 — first wrapper retains every authored slot, root tutorial, mask range and logo/helper identity
- tests/field-display.test.ts:100 — four child writes replace authored scale in order, leaving root and other slots alone
- tests/field-display.test.ts:185 — new/cached wrappers use fresh identities and tutorial selection; cache does not retain authored slot mutations
- tests/field-display.test.ts:405 — read snapshots never change identity, pose, clocks, entropy or shared authored placements
- tests/field-population.test.ts:26 — population retains every authored slot, invisible helper, mask and selected tutorial at its actual parent
- tests/field-queries.test.ts:52 — live first/new field Script widths keep the authored and four-child setter controls
- tests/field-queries.test.ts:146 — field text receives actual World/Main ancestry beyond the existing authored mask ranges
- tests/grow-flak.test.ts:175 — Flak polls authored frame15 before movement, emits area damage once per polled frame, and never tests tanks
- tests/grow-flak.test.ts:206 — Flak wall expiry takes precedence over authored frame15 area damage
- tests/homing-projectiles.test.ts:95 — enemy seekers and orbitals steer toward rotated authored hit locations, not tank centers
- tests/hud.test.ts:44 — fire panel retreats by its full authored height after 75 idle frames
- tests/live-actor-behaviors.test.ts:52 — Wall Flower and Aggressor share one destination in registered authored order
- tests/live-actor-behaviors.test.ts:200 — allied 7001 and 4001 primary weapons keep authored order before behavior writes
- tests/live-actor-behaviors.test.ts:233 — category 7001 registers only on allied actors while authored visuals remain
- tests/main-background.test.ts:7 — Main shape356 retains its authored gradient matrix and duplicate end stops
- tests/main-menu.test.ts:61 — numeric registrations preserve authored placement/scale and stable symbol identities
- tests/minimap.test.ts:16 — authored map layouts retain their sizes, registration points and cell spacing
- tests/mock-part-animation.test.ts:56 — body clusters retain authored travel, angles, independent children and long loops
- tests/mock-projectile.test.ts:99 — empty authored Flak frames have neither mock painting nor point contact
- tests/pause-motion.test.ts:27 — pause imports the authored button registrations, scale and native symbols
- tests/pause-motion.test.ts:93 — pause retraction preserves a parked button at its authored twip coordinate
- tests/phasing.test.ts:91 — registration keeps the first behavior ID and every authored visual part
- tests/player-clocks.test.ts:225 — Massive Cannon completion follows the bullet phase and observes looping authored frames during pause
- tests/profile.test.ts:72 — creator uses authored rings, weapon centers, and the large-class selection rectangle
- tests/projectile-bounds.test.ts:98 — held authored frame and grow root scale/heading determine geometric bounds
- tests/projectile-bounds.test.ts:198 — stand-in shell bounds derive from the authored projectile geometry
- tests/projectile-geometry.test.ts:33 — basic and scaled shells retain authored strokes, dimensions, offset and palette
- tests/projectile-geometry.test.ts:112 — Grow held frame uses its authored heading/scale without applying active-age growth again
- tests/projectile-hit-flags.test.ts:137 — Whip sets the flag after remembering and before queuing its authored effect
- tests/projectile-order.test.ts:122 — Massive Cannon samples its authored width and advances after a hit, skipping previously hit tanks
- tests/roster-identity.test.ts:65 — canonical mock identity includes every part field and preserves authored part order
- tests/screen-effects.test.ts:195 — imported screen metadata retains independent lifetimes and authored fading opacity
- tests/special-projectiles.test.ts:299 — hit location uses the nearest authored detail, including weapons, first ties and hull rotation
- tests/special-projectiles.test.ts:338 — Spinner weapon retains ordinary aiming rather than its authored fixed mount angle
- tests/spikes.test.ts:40 — Spike samples all seven authored emitters and records a hit immediately without a weapon timer or target
- tests/status.test.ts:199 — forcefield impact returns to idle and broken/rearm clips follow the authored frame scripts
- tests/tank-eligibility.test.ts:37 — authoritative profile unlock lists override the level fallback and never lock decorative bodies
- tests/tank-info.test.ts:30 — tank information entrance gates each authored panel and its return moves all labels out
- tests/tank-viewer-layout.test.ts:18 — viewer fields keep local text bounds separate from authored placement matrices and font advances
- tests/tank-viewer-layout.test.ts:41 — viewer lookup retains all authored sort poses and clamps one-frame button states
- tests/tank-viewer-layout.test.ts:93 — viewer warning retains separate triangle hole, mark paint and authored registration
- tests/tank-viewer.test.ts:38 — viewer name and author sorts are ascending and case-insensitive with a stable tie adapter
- tests/upgrade-loading-art.test.ts:21 — loader preserves five authored dots, their depth order and static label
- tests/upgrade-loading.test.ts:25 — constructor preserves three authored identities before the index0 sentinel exists
- tests/upgrade-loading.test.ts:42 — live class%i keeps authored holes and class/slot TAG order
- tests/viewer-highlights.test.ts:57 — warning reads authoritative profile unlocks, with body parts exempt
- tests/viewer-rejections.test.ts:5 — rejection metadata retains the authored91-frame independent alpha tracks and placement
- tests/viewer-rejections.test.ts:21 — rejection stays on the authored final visible frame and is deleted when it reaches the end
- tests/viewer-storage.test.ts:25 — save identity checks exact author/name and every ordered part field
- tests/weapon-aim.test.ts:52 — a spawner keeps its authored facing while a normal enemy cannon tracks its own target
- tests/weapon-aim.test.ts:110 — the hidden allied autocannon runs in the primary pass before an earlier-authored behavior mount
- tests/whip.test.ts:79 — primary child registration points use retained child frame and composed authored transform
- tests/whip.test.ts:135 — damage precedes remembering the hit and the impact uses the authored global queue quirk
- tests/whip.test.ts:169 — last authored frame expires before contact or emitter follow regardless of active age
- tests/whip.test.ts:199 — missing owners retain their last position until authored expiry
- tests/win-screen.test.ts:21 — win retains the authored active controls and static title while omitting retired promotion
- e2e/creator-part-details.spec.ts:5 — creator part details retain authored text, masked thumbnail and hover lifecycle
- e2e/creator-save-dialog.spec.ts:13 — authored save dialog preserves names, exports the tank code and isolates unavailable sharing
- e2e/creator-save.spec.ts:8 — creator: authored exit/name/code dialogs, saved return and offline sharing
- e2e/creator-text.spec.ts:10 — creator text uses the authored fonts, alignment, line spacing and clipped accessible fields
- e2e/mock-parts.spec.ts:41 — creator previews distinct guns and behaviors and places their authored extents
- e2e/pause-layout.spec.ts:28 — pause retains authored raster extents, caption geometry and root paint beneath its bitmap
- e2e/screens.spec.ts:91 — win screen fades in its authored controls and omits retired promotion
- e2e/settings-screen.spec.ts:3 — menu settings use authored frames and commit unrestricted duplicate hotkeys on Back
- e2e/upgrade-presentation.spec.ts:12 — upgrade screen preserves authored three-card geometry, summaries and live fitted artwork
- e2e/viewer-rejections.spec.ts:9 — viewer rejection uses authored fades, pointer shielding and independent timed lifetimes

#### imported (17)
- tests/creator-details.test.ts:52 — rollover imports retain fixed registration, seven fields and the independent arrow/thumbnail masks
- tests/creator-enemy-stats.test.ts:25 — suggested life keeps the distinct panel, save and import rounding order
- tests/creator-enemy-stats.test.ts:57 — import comparison uses preceding counters and preserves a manual-mode latch
- tests/creator-submission.test.ts:46 — creator submission checks empty strings, preserving whitespace and existing imported punctuation
- tests/editor-display.test.ts:72 — imported rotation stays raw until that control releases, including a no-move release
- tests/editor-validation.test.ts:49 — setup/import snapshots, no-op acceptance and unlimited undo retain independent part copies
- tests/pause-motion.test.ts:27 — pause imports the authored button registrations, scale and native symbols
- tests/profile.test.ts:122 — creator saves preserve submitted names and refresh difficulty instead of stale imported data
- tests/roster-identity.test.ts:149 — a tank retains its imported birth DATA even when its live code metadata is replaced
- tests/screen-effects.test.ts:195 — imported screen metadata retains independent lifetimes and authored fading opacity
- tests/tank-code.test.ts:36 — tank code export writes stored difficulty while import recalculates it from the design
- tests/upgrade-screen.test.ts:12 — upgrade root imports the shade, foreground, field metrics and centered card geometry
- tests/viewer-code-flow.test.ts:81 — asynchronous code return preserves imported provenance while releasing stale pane ownership
- tests/viewer-navigation.test.ts:4 — single imported tank disables small-view navigation but detail allows one same-tank Next refresh
- tests/viewer-navigation.test.ts:69 — empty imports keep page one out of zero and disable all controls until local reset
- e2e/creator-transform.spec.ts:98 — imported transform getters copy on a no-move release and cancel restores clips
- e2e/creator-validation.spec.ts:86 — resize rejection restores pre-click snapshot and accepted no-op/import undo states

#### native (12)
- tests/edit-slider.test.ts:7 — native edit variants use compact, large and hidden map geometry
- tests/effect-playback.test.ts:247 — completion uses authoritative native frame/count while compatibility ages and durations can no longer fake readiness
- tests/field-population.test.ts:186 — effect geometry input reads the exact retained owner pose without advancing or discovering native clips
- tests/glow-filter.test.ts:24 — native CT concatenation uses signed Fixed8 multiply and signed integer offsets
- tests/hud.test.ts:54 — weapon rows retain first mount order, first counter and native short names
- tests/pause-motion.test.ts:27 — pause imports the authored button registrations, scale and native symbols
- tests/pickup-display.test.ts:47 — construction preserves speed/rotation RNG and UID streams without borrowing native frame-script entropy
- tests/pickup-playback.test.ts:30 — ${cohort} ${label}: retained root and native child checkpoint replay
- tests/secondary-help.test.ts:43 — choosing an upgrade preserves the help state and native centered placements
- tests/win-screen.test.ts:4 — win preparation takes forty frames and nineteen blur passes before the native fade
- e2e/edit-flow.spec.ts:13 — edit slider: native map variants, confirmation, same-level choice and editor cancellation
- e2e/screens.spec.ts:43 — tank information shows native class attributes and returns to a frozen pause

#### observed (5)
- tests/field-display.test.ts:314 — the resolved sizing seam executes synchronously and height observes the width result without measuring a changed avatar
- tests/player-clocks.test.ts:225 — Massive Cannon completion follows the bullet phase and observes looping authored frames during pause
- tests/projectile-hit-flags.test.ts:78 — Un and Massive set their flag after removal-time callbacks observe false
- tests/retained-ancestry.test.ts:156 — movement callbacks observe field setters before sibling follow
- tests/screen-effects.test.ts:119 — pause can pass the final frame and loop; resume only removes a clip observed at its current final frame

#### mock (9)
- tests/mock-part-animation.test.ts:17 — mock Skittish translates its satellite and Phasing traverses square edges
- tests/mock-part-animation.test.ts:27 — mock bubble breathing changes the full silhouette and preserves stopped parents
- tests/mock-projectile.test.ts:28 — mock basic and heavy cannon shots keep 12px and 30px visible diameters and contact
- tests/mock-projectile.test.ts:51 — a homing enemy shot can be intercepted outside the former tiny universal mock radius
- tests/mock-projectile.test.ts:80 — mock painted contours and collision update together when a retained shot moves or scales
- tests/mock-projectile.test.ts:99 — empty authored Flak frames have neither mock painting nor point contact
- tests/roster-identity.test.ts:47 — canonical mock identity includes every design field rather than only ID or weapon points
- tests/roster-identity.test.ts:65 — canonical mock identity includes every part field and preserves authored part order
- tests/roster-identity.test.ts:91 — canonical mock identity ignores JavaScript property insertion order

#### source (2)
- tests/spikes.test.ts:55 — Spike applies its source15-call contact memory and still pushes through protection
- e2e/upgrade-defaults.spec.ts:13 — exact upgrade defaults use newest saved avatars independently of enemy sources

Note: the title extractor misses the two `test.skipIf(!source || !existsSync(source))(` titles (nested parens): tests/tank-code.test.ts:21 "all 75 built-in encrypted tank codes decode to their stored geometry" and tests/roster-identity.test.ts:25 "all imported builtin designs retain their exact encrypted DATA identity" (the latter has "imported"+"exact"+AS3 `DATA`).

## 2. Fixtures in tests/fixtures (25 files, 19 JSON = 6.78 MB on disk)

Provenance proven from git: at 352a9af every JSON was named `*-original.json` / `*-reference.json` and carried `originalSha256: f5827841…` (the original SWF hash), `probeSha256`, `emitterSha256`, `addedGlueAbcSha256`, `sourceAudit` (hashes of `export_scripts/scripts/Main.as`, `export_scripts_deobf/…`, `export_pcode/…`), `runtime: Ruffle0.7.1`, `swfSha256`, `generatedBy: bun tools/import-creator-*-reference.ts`. Cleanup (#171/#181) deleted that metadata, renamed files, and renamed string tokens (`BT3_EFFECT_BEGIN`→`EFFECT_BEGIN`, `_-4z`→`ImpactEffect`, `BubbleTanks3_fla::componentbubbleyellow_65`→`YellowComponentBubble`, `flash.display::MovieClip`→`MovieClip`, `original-1659`→`authored-1659`, `BT3_FIELD_POSE`→`FIELD_POSE`, `EnemyAI`→`EnemyTank`, dropped `className/parentClass/pointClass` row fields). A python diff shows the numeric payloads are byte-identical to the pre-cleanup recordings (`binaryWords`, `cases`, `runs`, `pickup-pose`, `lower/under-avatar-paint`, `creator-release`, `creator-transform`, `bitmap-blur` all `==` old; others differ only by the dropped/renamed string fields). **So all 19 JSON fixtures still hold measurements of the original game, or of Flash behaviour in Ruffle (`bitmap-blur.json` is a standalone filter probe, not a game capture), with their labels renamed.**

| file | bytes | holds | produced by | revealing keys / values | readers | unread keys | verdict |
|---|---|---|---|---|---|---|---|
| actor-clock-a.json | 1,679,964 | string-table + 29,447 packed trace records + 200 f64 pose word strings, cohort "a" | Ruffle run of original SWF with injected probe glue | `ACTOR_CLOCK_BEGIN/ACTION/BITS/NPC/STATE/RESTORE/DONE`, `constructor`, `MovieClip`, `$auto`, `WiggleClusterPart`, `RotatingMachineGunPart`, `YellowComponentBubble`, `muzzle_mc`, `1_mc…6_mc`, NPC id `E10000033`, phases `enter/exit`, `post-deactivate-original`, `post-restore-original` (literal word "original" survives), `*-glue` (probe glue) | tests/actor-artwork-phase.test.ts via tests/support/actor-clock-rows.mjs | `fields`; all 200 `poses` (matrix words never read); test reads only `frame` of 4,334 of 27,972 BITS rows (15%) — NPC/STATE/RESTORE rows unused | RECORDING — decision needed; strip-able to a ~5 KB (label,tick,phase,name,frame) table |
| actor-clock-b.json | 1,702,656 | same, cohort "b" | same | same | same | same (4,395 of 28,372 rows used) | RECORDING — as above |
| actor-point.json | 90,086 | 112 samples × 23 f64 word pairs (Point conversions) | original Setup(Main)/ShrinkBubblefield ×119 with probe glue, ByteArray words | `sourceMatches`, `receiverMatches`, `design{collapseCalls:119,…}`, roles `root-p0`, `actorLayer-*` | tests/retained-ancestry.test.ts (+ fixtures/world-layer-number.ts reads world-layer.json) | whole `design` block (17 keys), `sourceMatches`, `receiverMatches` (nothing in repo reads them) | RECORDING — decision needed; `design`/`*Matches` strip-able |
| bitmap-blur.json | 3,786 | 9×9 ARGB grids for 6 blur cases | Ruffle 0.7.1 probe of a Flash BlurFilter (not the game) | (metadata already stripped) | tests/bitmap-blur.test.ts | `width`,`height` | RECORDING of Flash runtime behaviour — decision needed (small) |
| creator-point.json | 16,909 | 10 drag + 5 placement gestures with expected part coords | unmodified original creator in Ruffle/Chrome, public mouse input + Save/Copy export (`tools/import-creator-point-reference.ts`, since deleted) | instance names `1_mc`…`9_mc`; drag names were `original: …`, now `dpr1: …` | tests/creator-point.test.ts, e2e/creator-point.spec.ts, e2e/placement.spec.ts | none | RECORDING — decision needed |
| creator-release.json | 23,933 | 2 DPR runs × 18 snapshots of part state after marquee/slider/click/drag/layering | original creator in Ruffle (`import-creator-release-reference.ts`) | `1_mc`…`4_mc` | e2e/creator-release-order.spec.ts, e2e/creator-release-adapters.spec.ts | none | RECORDING — decision needed |
| creator-transform.json | 18,082 | 16 rotate/resize slider cases | original creator in Ruffle | `Rotate_mc`, `Resize_mc`, `1_mc`, `2_mc` | tests/creator-transform.test.ts, e2e/creator-transform.spec.ts | none | RECORDING — decision needed |
| effect-clock.json | 1,395,590 | `clips.roots` (15 effect classes with SWF symbol ids 1723,1767,1834,1746,1745,1740,2175,1789,1769,1735,52,2212,11,114,2173 + descendants 2069 etc.) + 23,705 trace records | Ruffle probe of original; `clips` was `sourceAudit.roots` (from decompiled code: `constructorOnlySuper` → `plainConstructor`) | `className` (renamed obfuscated classes), `plainConstructor`, `frameScript`, `symbol`, `EFFECT_BEGIN/BITS/NULL/POLL/DONE`, `Shape`, `MovieClip`, `MorphShape`, `CollapseGlow` (was `BubbleTanks3_fla::bubbleexplosiongloweffect_531`), `effect_1…30`, `line_mc` | tests/effect-clock.test.ts, tests/effect-playback.test.ts (+support/effect-clock-rows.mjs, effect-clock-child.ts) | `fields` | RECORDING + decompiled-code audit — decision needed |
| field-mask.json | 26,595 | 14 wrapper controls, 25 binary words, 97 samples (hitTestPoint/width/bounds) | Ruffle probe around original sprites 1551/1542 | `binaryWords`, `wrappers[].children[].symbol`, label `field1551` | tests/display-mask.test.ts | `wrappers[].children[].name` | RECORDING — decision needed |
| field-setters.json | 2,061 | 13 `FIELD_POSE …` trace text rows + `inputs` | probe on original mask1542 (`BT3_FIELD_POSE`) | `authoredMask`, `collapseDivisor:204`, trace row text | tests/field-display.test.ts (rows only) | entire `inputs` block (`authoredMask`,`setterScales`,`collapseDivisor`,`collapseRows`,`compoundPosition`) | RECORDING — decision needed; `inputs` strip-able |
| lower-effect-paint.json | 17,414 | 45 sample points × 36 pixel samples (masked/hidden/bare) | Ruffle pixel probe of original | — | e2e/lower-effect-paint.spec.ts, tools/fixtures/lower-effect-paint.ts | none | RECORDING (pixels of original rendering) — decision needed |
| pickup-pose.json | 73,759 | before/inside × 12 cohorts: RNG results + 17 checkpoints | was `pickup-pose-original.json` (original run) | cohort names | tests/pickup-playback.test.ts (Object.entries) | none | RECORDING — decision needed |
| script-bounds.json | 3,598 | 17 beam-bounds cases + leaf twips | probe on original mask1542/shape1541 | `leafTwips` (was `originalLeafTwips`), `trace: 'BEAM_BOUNDS …'` | tests/display-geometry.test.ts, field-display.test.ts, script-twip-bounds.test.ts | none | RECORDING — decision needed |
| text-contact.json | 119,170 | StaticText hit/point samples, 157 words, 322 samples | probe on original StaticText 1659–1666 | `textInventory{id,tag:33,boundsTwips}` (DefineText2 tag), `derived`, labels `authored-1659…1666` | tests/text-engine.test.ts only, and only to assert text-engine.json is a superset of it | `wrappers`, `derived`, `tag`, `renderer`, `gridFit`, … | RECORDING; effectively vestigial — delete with test 1 of text-engine.test.ts (–119 KB) |
| text-engine.json | 1,164,998 | superset: 649 words × 2,554 samples × 66 fields | same probe family | same + `engine-*`, `edge-*` cases | tests/text-engine.test.ts (+support/text-engine-compare.ts) | `wrappers`, `derived`, `tag`, `renderer`, `gridFit`, `sharpness`, `thickness`, `source`, `symbol`, `name`, `depth`, `clipDepth`, `label` | RECORDING — decision needed |
| under-avatar-paint.json | 17,467 | as lower-effect-paint | Ruffle pixel probe | — | e2e/under-avatar-paint.spec.ts, tools/fixtures/under-avatar-paint.ts | none | RECORDING — decision needed |
| under-avatar.json | 11,359 | 9 diameter cases, 29 phases × 11 ByteArray f64 words | probe on original 1544/1543 | `leafTwips`, `words` | tests/under-avatar-size.test.ts | `fields` (decoded positionally), `repeat`, `rootScale` | RECORDING — decision needed |
| world-layer.json | 60,021 | 90 samples × 21 f64 words through collapse | original Setup(Main)/ShrinkBubblefield ×119 | `design{collapseCalls:119, finishHas120thShrink, waveChildAndHighlightScale…}`, phases `*-glue` | tests/world-layer.test.ts, e2e/collapse.spec.ts, tests/retained-ancestry.test.ts (via world-layer-number.ts) | whole `design` block, `parentMatches` | RECORDING — `design` strip-able |
| world-motion.json | 353,743 | 400 samples × 31 f64 words | original `AdjustBubblefieldObjects` ×161 | `design{acceleration:0.6,clamp:6,friction:0.09,snap:0.5,…}`, `parentMatches` | tests/world-motion.test.ts (+support/world-motion-compare.ts) | whole `design` block, `parentMatches` | RECORDING — `design` strip-able |
| actor-attachments.ts / pickup-attachments.ts / field-layout.ts | 78/80/75 | one-line re-exports of tools/fixtures/* | hand-written | — | ~45 / 8 / 33 tests | — | neutral |
| empty-field.ts | 352 | `cacheEmptyField` helper | hand-written | — | 16 tests | — | neutral |
| shield-turret-caller.ts | 934 | Cruiser-based tank design | hand-written from src/game/data/tanks.json | — | 2 tests + 1 spec | — | neutral |
| world-layer-number.ts | 501 | decodes world-layer.json words ("Builtin ByteArray words") | hand-written | comment names Flash `ByteArray` | retained-ancestry.test.ts | — | neutral helper of a recording |

Old-name / original-text search over all JSON string values: no `Bubble Tanks`, `BT3`, `Hero`, `Armor`, `swf`, `flash`, `Ruffle`, `.as` remain. Remaining provenance tokens: `post-deactivate-original`, `post-restore-original` (actor-clock a/b), `*-glue` (probe glue; actor-clock, world-layer), `authored-1659…1666` (1,000+ occurrences; replaced `original-…`), SWF character ids everywhere (`symbol`, `id: 1659`, `field1551`), `tag: 33`, `_mc` instance names. No on-screen text (StaticText content is not stored; only ids and bounds). Glyph-split text: none found (no single-character string sequences).

## 3. Outside data, env vars, paths

| env var | read at | documented |
|---|---|---|
| SOAPTANK_BUILTIN_TANKS_FILE | tests/tank-code.test.ts:7 (skipIf :20), tests/roster-identity.test.ts:23 (skipIf :24) | README.md:44, docs/v2-plan.md:205 |
| SOAPTANK_EFFECT_DIAGNOSTICS | tests/effect-playback.test.ts:176 (writes `test-results/retained-effects/*.json`) | README.md:41 |
| SOAPTANK_FIXTURE_PORT | tools/visual-fixtures.ts:27, e2e/screens.spec.ts:95, e2e/win-lifecycle.spec.ts:9 | README.md:42 — but 75 specs and playwright.config.ts:28 hard-code `127.0.0.1:3102`, so overriding it breaks the suite |
| SOAPTANK_PLAYTHROUGH_LONG_RUN | e2e/playthrough.spec.ts:5 | README.md:36/40, docs/delivery.md:28, .github/workflows/ci.yml:38 |
| SOAPTANK_E2E_FRAME_DELAY_MS | e2e/helpers/frame-paced-test.ts:7 | README.md:43 |

No other `process.env`/`Bun.env`/`import.meta.env` in tests/, e2e/, tools/ or root configs. Only skip conditions: the two skipIf above. `existsSync`: those two plus playwright.config.ts:14 (`/usr/bin/google-chrome` absolute path, optional). No `../` path leaves the repo; all `readFileSync` targets are `src/game/data/*.json` or `tests/fixtures/*` (relative to cwd). The SOAPTANK_BUILTIN_TANKS_FILE tests expect exactly 75 records in key order matching `[AVATARS, ENEMIES, BOSSES]` with `code` and `plaintext` fields — i.e. the original game's encrypted built-in tank catalog; no file in either repo branch supplies it. The tank-code key suffix `'m7U5kDYy5W'` is re-hard-coded at tests/tank-code.test.ts:40 and e2e/creator-save-dialog.spec.ts:57 (duplicate of src/game/services/tank-code.ts:5 SALT; the original game's tank-code salt).

## 4. File names carrying old vocabulary

- `mock-*` (stand-in-for-original-art vocabulary): tests/mock-projectile.test.ts, tests/mock-part-animation.test.ts, e2e/mock-assets.spec.ts, e2e/mock-body-motion.spec.ts, e2e/mock-part-motion.spec.ts, e2e/mock-parts.spec.ts, tools/fixtures/mock-assets.ts, tools/fixtures/mock-part-motion.ts, tools/fixtures/mock-parts.ts (9). Fixture route values `mock-assets`, `mock-parts`, `mock-part-motion`, `mock-body-motion`; `<button id="mock">` (tools/visual-fixtures.ts:22, browser.ts:532). They mirror src names (src/game/assets/mock-part.ts, mock-projectile.ts, services/mock-audio.ts, data/mock-part-timelines.json, `AssetPack.mock()`), so a rename must be coordinated with src.
- Flash/probe vocabulary: tests/script-twip-bounds.test.ts (twip + "Script bounds"), tests/fixtures/script-bounds.json, tests/retained-ancestry.test.ts, tools/fixtures/glow-oracle.ts (oracle), tests/catalog-descriptions.test.ts (asserts original flavour text, see §5b).
- Neutral despite matching: tests/stage-capture.test.ts, tools/fixtures/pixi-capture.ts.
- Screenshot output names: 111 hard-coded `test-results/mock-*.png` paths in 76 specs + 12 `testInfo.outputPath('mock-…')` (e.g. `mock-mock-assets.png`, e2e/mock-assets.spec.ts:45).
## 5. Comments (exhaustive provenance list)

591 comments scanned in tests/, e2e/, tools/; 132 flagged in 97 files. Counts: retained 45, frozen/recorded 23, movieclip/frame script 16, exact 13, authored 12, measured 11, classic/reference/legacy 7, native 6, shipped 4, quirk/bug 2, genuine/actual/real 2, mock 1, decompiled/source 1

Provenance-bearing (excluding comments whose only hit is retained/exact):

- tests/actor-artwork-lifetime.test.ts:175 [frozen/recorded,classic/reference/legacy] "Literal deterministic negative-Y windows from both captures; no"
- tests/actor-artwork-phase.test.ts:173 [native] "Telemetry cannot seek/reset a constructed native tree."
- tests/actor-parents.test.ts:130 [measured] "The actor-clock measurements contradict the former detached-art freeze."
- tests/behavior-targets.test.ts:139 [classic/reference/legacy] "Same UID is a different clip, not a replacement reference."
- tests/collapse.test.ts:158 [movieclip/frame script,retained] "Compound position setters retain their own twip getters, rather than scaling raw camera coordinates."
- tests/creator-controls.test.ts:35 [movieclip/frame script] "Declared text bounds already include the internal +740-twip text matrix."
- tests/creator-transform.test.ts:7 [frozen/recorded,retained] "Each capture starts with scale1/rotation0. The retained handle follows"
- tests/damage.test.ts:119 [shipped] "Damage contract for extensions, not an obtainable shipped loadout/status."
- tests/display-geometry.test.ts:86 [frozen/recorded] "This is an adapter control, not evidence that the loaded player uses this mapping."
- tests/effect-playback.test.ts:70 [native] "Native Shape wrappers can change their symbol without changing identity."
- tests/effect-playback.test.ts:74 [movieclip/frame script] "All own-pose/descendant correspondence claims are EXIT only."
- tests/effect-playback.test.ts:105 [authored] "Numeric authored own placement, including historical detached children."
- tests/encounter-selection.test.ts:22 [mock,retained] "Edited mock records must not retain a builtin's encrypted identity."
- tests/field-birth-order.test.ts:55 [frozen/recorded] "Captured before the third jump on PR152 1f28a46, after 119 travel frames."
- tests/field-birth-order.test.ts:120 [authored] "Independent expectation: each integer X/Y draw times authored"
- tests/field-display.test.ts:97 [measured] "measured control"
- tests/field-display.test.ts:316 [shipped] "Synthetic identity/setter-order control ONLY; this callback is not shipped geometry."
- tests/field-display.test.ts:429 [frozen/recorded,retained] "Inputs/expectations below come from independently retained traces."
- tests/field-display.test.ts:433 [frozen/recorded] "comparisons use parsed trace text; they are not f64 word proofs."
- tests/field-queries.test.ts:66 [measured] "This is not a measurement of the tutorial or complete field."
- tests/field-queries.test.ts:149 [native] "Synthetic text isolates owner/range routing, not native tutorial contours."
- tests/hotkeys.test.ts:30 [quirk/bug] "The unassigned toUpperCase return preserves this quirk."
- tests/mounted-art.test.ts:37 [classic/reference/legacy] "Stage-owned test; other cases exercise explicit legacy ages."
- tests/npc-deactivation.test.ts:115 [shipped] "Preserve the shipped NaN retarget failure and the newly appended bullet order."
- tests/pickup-playback.test.ts:75 [movieclip/frame script] "declared inside-ENTER construction"
- tests/player-clocks.test.ts:231 [movieclip/frame script] "EXIT25 is25; the next ENTER reaches26 before Run polls."
- tests/playthrough-pilot.test.ts:16 [frozen/recorded] "explicit controlled fixture, not a position from that trace."
- tests/projectile-display-motion.test.ts:113 [classic/reference/legacy] "A length10 copied Buster vector; its tiny negative residual truncates to0."
- tests/projectile-order.test.ts:300 [movieclip/frame script] "The infection projectile still reaches both twip setters after the failed acquisition."
- tests/registered-effects.test.ts:211 [movieclip/frame script] "Explicit artificial final-at-next-ENTER setup."
- tests/screen-effects.test.ts:133 [native] "Compatibility telemetry is independent of the native timeline."
- tests/spinner.test.ts:44 [quirk/bug] "Keep the degree-as-radians quirk, then apply each birth display setter."
- tests/tank-art.test.ts:50 [measured] "Constructor before ENTER1: EXIT1=1, EXIT60=10 (measured cohort)."
- tests/tank-bounds.test.ts:160 [movieclip/frame script] "Keep this width assertion independent of diagonal twip residue."
- tests/under-avatar-size.test.ts:51 [frozen/recorded,movieclip/frame script] "Frozen words come from ByteArray snapshots, not this implementation."
- tests/upgrade-loading.test.ts:12 [authored,movieclip/frame script] "Authored viewer1934 registrations, in pixels (upgrade-screen.json stores twips)."
- tests/upgrade-loading.test.ts:284 [authored] "Cached edge count2, three valid authored slots."
- tests/upgrade-loading.test.ts:298 [movieclip/frame script] "Each swallowed Error still reaches gotoAndStop(2)."
- tests/viewer-highlights.test.ts:64 [classic/reference/legacy] "An unlocked low-tier weapon stays usable even when a legacy tier fallback would reject it."
- tests/world-layer.test.ts:13 [movieclip/frame script] "* Decode the ByteArray words, without decimal round trips or generated expectations."
- tests/fixtures/shield-turret-caller.ts:5 [decompiled/source] "Playwright's Node loader requires explicit file reads for the source JSON tables."
- tests/fixtures/world-layer-number.ts:2 [movieclip/frame script] "* Builtin ByteArray words, not generated decimal expectations."
- tests/support/actor-clock-rows.mjs:1 [frozen/recorded] "* Pure decoders for the frozen actor clock contract in tests/fixtures."
- tests/support/effect-clock-child.ts:4 [authored,retained] "* getChildAt paths follow render order, not a retained Map's insertion history. * This maps the candidate's authored children only; it does not emulate * transient null lookups or prove that a candidate is the same object."
- tests/support/effect-clock-rows.mjs:1 [frozen/recorded] "* Pure decoders for the frozen effect clock contract in tests/fixtures."
- tests/support/text-engine-compare.ts:1 [frozen/recorded] "* Candidate-only comparison AFTER the binary words were frozen. * No capture/fixture writes; Script bounds never supply candidate bounds."
- tests/support/text-engine-compare.ts:88 [measured] "exist here. The measured clip checks its inverse before this child."
- tests/support/world-motion-compare.ts:1 [frozen/recorded] "* Candidate only: consumes already frozen words. Never produces an oracle."
- e2e/creator-control-components.spec.ts:97 [frozen/recorded] "Capture loss is delivered at the next pointer event; cancellation restores the start value."
- e2e/creator-controls.spec.ts:55 [frozen/recorded] "The accepted no-op release is recorded."
- e2e/creator-drag.spec.ts:9 [classic/reference/legacy] "Public Save/Copy exports from the drag reference scenario."
- e2e/creator-drag.spec.ts:45 [measured] "Match the measured4× embedding so every quarter-pixel step is explicit."
- e2e/creator-enemy-sliders.spec.ts:43 [movieclip/frame script] "The dragged cursor stays at12.35twip-quantized pixels, rather than inverse-mapping375."
- e2e/creator-palette-tabs.spec.ts:28 [movieclip/frame script] "Chromium quantizes each nested CSS position to 1/64px; allow one twip."
- e2e/creator-release-order.spec.ts:120 [retained,genuine/actual/real] "A genuine workspace click consumes the retained flag and selects the pair."
- e2e/creator-transform.spec.ts:169 [measured] "the right edge first, then use the measured endpoint→midpoint gesture."
- e2e/main-menu.spec.ts:36 [authored] "Pixel centers lie inside the authored endpoints; browser interpolation rounds channels."
- e2e/pause-flow.spec.ts:3 [frozen/recorded] "Software-rendered CI recorded 16s presentation/action waits per visit."
- e2e/pause-layout.spec.ts:87 [frozen/recorded] "An opaque initial capture covers the root text; the settled blur reveals it."
- e2e/placement.spec.ts:21 [measured] "Replay a measured gesture: canvas-relative integers at the fitted"
- e2e/settings-screen.spec.ts:76 [measured] "Keep the complete shared-clock and focus proof within one measured budget."
- e2e/shield-turret-reachability.spec.ts:22 [measured] "Measured from the body artwork's pixels."
- e2e/upgrade-defaults.spec.ts:30 [frozen/recorded] "Explicit restored-history setup, not evidence of earning six ordinary upgrades."
- e2e/helpers/creator.ts:30 [authored] "* Follow the authored form/code screens; exit only after the save is acknowledged."
- tools/playthrough/browser.ts:79 [frozen/recorded] "Replay fingerprint includes every normal input; it is evidence, not a gameplay mutation."
- tools/fixtures/degradation.ts:76 [native] "One row per snapshot, with an identical native pose and scale."
- tools/fixtures/field-layout.ts:4 [movieclip/frame script] "* Explicitly supply pose/goto operations omitted by a raw scalar fixture layout. * Call only after artificial player/offset/scale/tutorial edits; never from production or drawing."
- tools/fixtures/glow-oracle.ts:4 [shipped] "* Independent byte-image oracle, never shipped in the game."
- tools/fixtures/glows.ts:15 [authored] "* Authored parameter coverage, independent shader pixels, and effect snapshots."
- tools/fixtures/homing-projectiles.ts:90 [authored] "At <5px the authored latch hits even when the tiny tank has no painted point here."
- tools/fixtures/lower-effect-paint.ts:14 [frozen/recorded] "* Same GLUE disc/positions as the frozen fixture; no candidate generates expectations."
- tools/fixtures/lower-effect-paint.ts:77 [genuine/actual/real] "* Real engine CreateEffect/reparenting through GameRenderer, with a deliberately absent-mask control."
- tools/fixtures/main-effects.tsx:124 [frozen/recorded,retained] "* Actual DOM Main, viewport renderer and shared stage loop, with retained frame evidence."
- tools/fixtures/mock-assets.ts:16 [authored] "* Authored dimensions, the actual procedural paint and the shoot-down adapter."
- tools/fixtures/mock-parts.ts:5 [authored] "* All catalog silhouettes, drawn with their authored frame/scale/registration."
- tools/fixtures/part-snapshots.ts:6 [frozen/recorded] "* Frozen production caches and body-class counting, separate from live artwork playback."
- tools/fixtures/phasing.ts:11 [classic/reference/legacy] "* Real active World frames and production paint, sampled with an opaque reference pose."
- tools/fixtures/pickup-ownership.ts:9 [native,measured] "* Artificial physical-child controls; neither ordinary gameplay nor measured native timing."
- tools/fixtures/screens.tsx:117 [frozen/recorded] "Counterfactual post-tail capture: compose the live production canvases with"
- tools/fixtures/svg-masks.ts:105 [frozen/recorded] "* Pixel evidence for the production SVG composer, independent of Pixi masks."
- tools/fixtures/tactical-hud.ts:12 [authored] "* Overlay artwork in isolation, with authored frames, fixed HUD sizes and fill overrides."

Ordinary-vocabulary hits (retained/exact only):

- tests/actor-artwork-lifetime.test.ts:89 "A flag does not destroy retained mounted instances."
- tests/actor-artwork-phase.test.ts:107 "No Run or paint arrays supply ownership. Removed objects stay retained."
- tests/creator-palette-rules.test.ts:66 "Extent181.5 and barY38 give exactly30px, halfway through row1."
- tests/display-geometry.test.ts:55 "A later mask hit resets a preceding miss; exact end depth is admitted."
- tests/effect-playback.test.ts:228 "Explicit timeline retirement/replacement control; the named property stays retained."
- tests/field-birth-order.test.ts:56 "The exact 33 construction draws and eight spawn poses remain below."
- tests/field-display.test.ts:89 "alpha-zero shape is retained, not discarded."
- tests/field-display.test.ts:432 "Number ulp from the exact binary32-to-Number expansion). Cached Number"
- tests/mounted-art.test.ts:116 "A rewound query reconstructs instead of retaining the later episode's pose."
- tests/projectile-boundary.test.ts:181 "strict <, first is exactly on the boundary."
- tests/projectile-geometry.test.ts:48 "Root scale, translation and rotation belong to the consumer, exactly once."
- tests/retained-ancestry.test.ts:87 "The intermediate stage Point is retained instead of assuming inverse(forward(p)) equals p."
- tests/script-twip-bounds.test.ts:84 "Repeated retained-pose queries and other instances keep the metadata intact."
- tests/status.test.ts:137 "Each mark draws a part index, rotation, then variant; repeats are retained."
- tests/upgrade-loading.test.ts:304 "Retained named card, already removed by the host."
- tests/whip.test.ts:187 "The shared stage clock advances the retained pose while gameplay does not call tickWhip."
- tests/world-motion.test.ts:56 "The mask update retains the latch false without writing the current mask at nonpositive X."
- e2e/creator-details-art.spec.ts:23 "Small clips are never enlarged; a palette preview retains full size."
- e2e/creator-drag.spec.ts:113 "Reuse the actual browser coordinates to deliver exactly zero delta."
- e2e/creator-palette-tabs.spec.ts:59 "The selected tab retains frame1 after pointer exit."
- e2e/creator-palette.spec.ts:74 "Ordinary release retains hover frame3."
- e2e/creator-palette.spec.ts:130 "StrictMode setup must still produce exactly one step for one wheel event."
- e2e/creator-preview.spec.ts:38 "must not satisfy the full-size check before the retained scene initializes."
- e2e/creator.spec.ts:42 "Exact drag coordinates need an unscaled workspace; fitted pointer events lose precision."
- e2e/screens.spec.ts:21 "including the retained dialog changing its title. No clock sleeps."
- e2e/shield-turret-reachability.spec.ts:24 "The unit proof validates this exact layout/class and its manual stats."
- e2e/tank-viewer.spec.ts:72 "Oversized retained artwork must not turn either fixed stage container into a scrollport."
- e2e/upgrade-presentation.spec.ts:135 "The retained pane is absent from accessibility."
- e2e/viewer-art-components.spec.ts:112 "A fresh job born at the held stage age must retain the empty"
- e2e/viewer-guide.spec.ts:79 "The tip reaches saved tanks; its upper corner retains only backdrop595."
- e2e/viewer-highlights.spec.ts:49 "New page jobs paint immediately without advancing the retained stage clock."
- tools/playthrough/browser.ts:8 "* Accelerated control-only session with the exact browser collision providers used by GameViewport."
- tools/playthrough/browser.ts:105 "short too: WeakRef.deref retains targets until synchronous work ends, so"
- tools/fixtures/actor-render-ownership.ts:60 "Read private retained views only in this tool. No production debug/fixture hook."
- tools/fixtures/actor-render-ownership.ts:180 "Positive controls: dead flag alone does not remove retained children. Real World status,"
- tools/fixtures/combat-effects.ts:75 "Late first paint must use the independently running retained tree, including"
- tools/fixtures/creator-details-art.ts:33 "* Exercise production caches and the retained offscreen artwork owner without editor UI."
- tools/fixtures/creator-details-art.ts:57 "retains its ordinary independent random clips; no renderer hook is added."
- tools/fixtures/crossing.ts:160 "* Retained-wrapper proof; artificial setup is not an ordinary playthrough."
- tools/fixtures/mock-assets.ts:35 "The retained avatar stays at World-local0. Place the isolated"
- tools/fixtures/orbital-width.ts:11 "* Production Script width, retained status pose and orbital spawn callback."
- tools/fixtures/orbital-width.ts:90 "The fixture supplies the omitted addChild phase: the retained hit"
- tools/fixtures/phasing.ts:39 "Retain one art pose: changing body geometry must not masquerade as an alpha change."
- tools/fixtures/projectile-clocks.ts:12 "* Retained stage-clock poses are consumed by the real renderer and collision adapter."
- tools/fixtures/screens.tsx:26 "Exact cohorts for lifecycle galleries; the accelerated pilot uses a live stage."
- tools/fixtures/screens.tsx:118 "the SAME shade/Main layering; never copy the retained win bitmap itself."
- tools/fixtures/svg-masks.ts:22 "* The real compiler must retain nested group transforms, holes and alpha-zero mask fills."
- tools/fixtures/tank-art.ts:13 "* Production tank/protection views, retained bounds and clocks through a paused World."
- tools/fixtures/under-avatar-paint.ts:72 "Changing raw gameplay/map scalars must not move the retained display."
- tools/fixtures/viewer-flow.tsx:61 "* Production viewer with an externally stepped stage clock for exact fade observations."
- tools/fixtures/viewer-tank-artwork.ts:35 "* Same mounted IDs in separate viewer instances must retain their own clip clocks."
### 5b. Original on-screen text and IDs asserted verbatim (string literals; full list in SCRATCH/strlits.txt)

These mirror src data (outside this slice), so the decision lives with src; tests would follow. Examples: original part flavour text tests/catalog-descriptions.test.ts:24-31 and tests/creator-details.test.ts:39 ("We've always wondered what sort of dark little secrets…says the Carrier.", "Small Bubble knows he's small…", "Haha, you can't hurt- HEY!…"); original typos kept: "Excedes maximum tank size" (tests/editor-validation.test.ts:29), "Excedes max complexity." (e2e/palette.spec.ts:96); "You've Proven Yourself The Greatest!" (tests/win-screen.test.ts:27, e2e/screens.spec.ts:103, e2e/playthrough.spec.ts:46); "You cannot submit tanks with nothing in them...Thanks!" (tests/creator-submission.test.ts:43, e2e/creator-save.spec.ts:91, e2e/creator-save-dialog.spec.ts:190); "Press \"P\" to pause!…" (tests/tutorial.test.ts:49); "Please Enter Tank  Code Below" (tests/tank-viewer-layout.test.ts:29); "Loading Tanks . . ." (tests/upgrade-loading-art.test.ts:48); "Welcome to the Tank Viewer Screen!" (e2e/local-viewer-actions.spec.ts:105); "You have jumped to a new bubblefield!" (e2e/feedback.spec.ts:100); boss/tank names "The Harbinger", "Death Larva", "The Forsaken" (tests/upgrade-offers.test.ts:18, e2e/upgrade-defaults.spec.ts:75). SWF instance names (`*_mc`, `*_txt`, e.g. `btnSortByBubbles_mc`, `BubblesReturnedSlider_mc`, `txtErrorOutputText_txt`) appear throughout creator/viewer tests and `data-creator-field` selectors. Original tank IDs `A10000036/40/41/63`, `E10000033` etc.: 14 literal uses (tests/field-birth-order.test.ts ×8, tests/playthrough-pilot.test.ts ×3, e2e/playthrough.spec.ts ×1, actor-clock JSON ×2). Original AS3 method names that exist only in tests (not in src): `TestForCollision` (grow-flak.test.ts:180), `WipeTank` (tools/fixtures/actor-render-ownership.ts:171/244), `GetLength` (actor-movement.test.ts:160), `MoveBullet` (projectile-timelines.test.ts:95), `Deactivate` (carrier-clock.test.ts:268 + 1); `Setup`/`Run` appear in 85 titles in 50 files.

### 5c. Hard-coded expectations copied from recordings, with a comment saying so

- tests/actor-artwork-lifetime.test.ts:175-178 — "Literal deterministic negative-Y windows from both captures": `[13,3,4,24,25,37,8,48,49,11]` / `[12,2,3,23,24,36,7,47,48,10]`.
- tests/tank-art.test.ts:50-51 — "Constructor before ENTER1: EXIT1=1, EXIT60=10 (measured cohort)" → `toBe(10)`.
- tests/field-birth-order.test.ts:54-57 — "Captured before the third jump on PR152 1f28a46" → `rng.state = 612916067` (references an old PR/commit of the classic repo).
- tests/playthrough-pilot.test.ts:15-20 — "Observed pre-crossing state at frame13450 … from that trace" → x −118.5, y 326.55, vy 4.380000000000003, life 169 (from a Soap Tank pilot trace, not the original — neutral but comment uses trace vocabulary).
- tests/field-display.test.ts:429-445 — "Inputs/expectations below come from independently retained traces" (FIELD_POSE rows).
- tests/bitmap-blur.test.ts:57 — "Preserve the actual GPU observation" (two recorded rounding differences).
- e2e/shield-turret-reachability.spec.ts:22 — "Measured from the body artwork's pixels."
- e2e/creator-drag.spec.ts:45, e2e/creator-transform.spec.ts:169, e2e/placement.spec.ts:21 — "measured" gestures replayed from the original creator recordings.
- tests/effect-playback.test.ts:184-190 and tests/text-engine.test.ts:54-59 — counts of recorded comparisons (660, 349, 1890, 5102, 6) asserted as constants.

## 6. Dead probes and vestigial tests

Known (confirmed): tools/fixtures/browser.ts:99-116,124-125 — 12 dataset values no spec reads (`playerDesign`, `secondary`, `forcefieldReady`, `forcefieldFrame`, `cameraScale`, `travel`, `field`, `connections`, `statusMarks`, `infectedLife`, `beamMidHit`, `beamBeyondHit`); tools/fixtures/collapse.ts:250-251 `nativeErase` (reads SWF symbols 2173/2069; null with the mock pack; unasserted); tools/fixtures/glows.ts:138-143 loop over sprite ids 1..65535 for "Authored variant" filters (empty with mock pack); e2e/audio-windows.spec.ts duplicates tests/audio.test.ts; tools/fixtures/screens.tsx:39 `worldGeneration` and tools/fixtures/pause-flow.tsx:37 `pauseAction` unread.

New:
1. **Tests whose only subject is the recording** (no engine code executed):
   - tests/effect-clock.test.ts:11 (15 generated tests ×2 cohorts), :38, :55, :67 — 4 of 5 declarations (≈18 runtime tests) assert only properties of effect-clock.json rows; only :75 runs `RegisteredEffects`.
   - tests/text-engine.test.ts:17 "distinct Engine controls preserve every earlier frozen Number…" compares text-engine.json against text-contact.json (fixture vs fixture). It is the only reader of text-contact.json → delete test + fixture (–119 KB).
   - tests/text-engine.test.ts:33 "the measured matrix schema is frozen" — asserts fixture field names and that recorded `main.*` values are identity.
2. **Unread fixture blocks**: `design` in actor-point/world-layer/world-motion (scenario parameters of the original probe, e.g. `collapseCalls:119`, `acceleration:0.6`, `friction:0.09`); `sourceMatches`/`receiverMatches`/`parentMatches` probe self-checks; field-setters `inputs`; under-avatar `repeat`/`rootScale`; text-* `wrappers`/`derived`; actor-clock `poses` + 85% of rows.
3. **Unasserted fixture outputs**: tools/fixtures/screens.tsx:139 `postCorner` (the comment at :136 says it checks Main's flash "stayed above the new shade", but e2e/win-lifecycle.spec.ts:33 only asserts `preCorner`); tools/fixtures/collapse.ts:248 `ids` (`bottom/top` uids) — not read by e2e/collapse.spec.ts; tools/playthrough/browser.ts:132/138 `inputDigest` and `downGrades` — computed ("it is evidence") but never asserted by e2e/playthrough.spec.ts.
4. **Write-only screenshots**: 111 `test-results/mock-*.png` + 12 `outputPath('mock-…')` screenshots/JSON written and never compared (e.g. e2e/creator-validation.spec.ts:108 is the only one whose buffer is used). They are evidence artefacts of the fidelity era.
5. **Fixture port option is half-wired**: SOAPTANK_FIXTURE_PORT honoured in 3 places, 3102 hard-coded in 75 specs + playwright.config.ts:28.
6. **Test-only subject**: tests/playthrough-pilot.test.ts tests tools/playthrough/pilot.ts (test tooling) — legitimate but test-of-test.
7. Minor: tests/support/text-engine-compare.ts exports `observedMatrix` that nothing imports.

Checked and clean: every fixture route in tools/visual-fixtures.ts (68) is selected by at least one spec; every exported e2e/helpers function is used.

## 7. Playthrough tooling

tools/playthrough/pilot.ts and browser.ts drive the Soap Tank engine only; no recording or original data is read. Ties to the original: hard-coded original tank IDs (`A10000063` start tank, e2e/playthrough.spec.ts:35; `A10000036/40/41` in tests/playthrough-pilot.test.ts:11,48); numeric original part ID `3010` in pilot scoring (pilot.ts:26); achievement name `'Boss Badge'` (browser.ts:135); original win title "You've Proven Yourself The Greatest!" and button "Continue Your Game" (spec:46,54); screenshots named `mock-playthrough-*.png`. The "trace"/"evidence" wording (browser.ts:79, pilot test :15) refers to Soap Tank's own runs. Unasserted proof fields: `inputDigest`, `downGrades`.

## Not checked

- src/, docs/, scripts and data outside tests/e2e/tools (the original text and IDs asserted here live in src/game/data).
- Whether each "authored"/Flash-jargon title is semantically about imported SWF data vs Soap Tank behaviour — classification is per term, not per title.
- Proof-object fields in tools/fixtures beyond a keyword heuristic (only top candidates verified); unused locals via heuristic, not `tsc --noUnusedLocals`.
- Semantic duplicates between e2e specs and unit tests other than audio-windows.
- Nothing was executed (no tests, builds or tsc); git history examined only at 352a9af vs HEAD.
