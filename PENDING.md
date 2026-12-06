# Suyuf - state at v87 (2026-12-06 09:23)

## LIVE v87
https://hayo-eg.github.io/suyuf/?v=87

## DONE SINCE v79 (all deployed and checked on screen)
- v80/v81/v82/v83 MAP: the castle is the full Tiny Swords keep (castle.png, 320x256, in the repo and in the SW precache list), sized to own the north-east corner, fully inside the card, contact shadow only, no node disc on it, القلعة plate centred under the gate, trees excluded from a margin around it, road drawn as one narrow dark path instead of a staircase of tiles, locked territories show a lock glyph.
- v83 CELEBRATION: the boxes were already 25px apart; the real defect was no visual separation, so the kills line now has 26px of air plus a thin gold rule above it.
- v84/v85 HEALTH BARS: instrumented the bar draw and read the log. Bars were drawn at each unit's own head height, so a short monster in front of a soldier painted its bar across that chest. Now soldier bars sit above their own heads, monster bars under their feet, damaged units only, champion none.
- v86/v87 DECO: the teal spiky sprite was a blue-green bush in a warm set, plus an oversized foreground bush row cut off at the bottom edge. Index 8 dropped from the ground scatter, the whole foreground bush row dropped.
- UPGRADE RUN (shop selector fixed: rows are #shopRows .maprow, first row's button is the damage upgrade): 1v1 win (+70 gold), buy damage 40 (gold 30, dmgMul 1.12), then normal = WIN at 67/189, 0 soldiers lost, +74 gold. Normal without the upgrade: one loss (champ 66/189, 1 soldier dead) and one narrow win (102/189) - a coin flip rather than a reliable loss.

## STILL OWED / NEXT
1. Parent's question: my own read on whether the map makes you want to conquer it (asked twice, not yet answered).
2. Stage 2 items from the original order: promote/underlings, the self-moving world (parked until asked).
3. One true cold offline launch of the installed PWA.
4. Castle label plate could be a touch larger; road still crosses under the node discs (acceptable but not elegant).

# Suyuf - state at v79 (2026-12-06)

## LIVE / DEPLOYED
v79 pushed (index.html, sw.js VNUM=79, manifest, assets ?v=79). GitHub Pages had not served v79 after 4 minutes of polling at the end of the run, so v79 is DEPLOYED BUT NOT YET SEEN LIVE. First thing next run: poll https://hayo-eg.github.io/suyuf/sw.js for VNUM='79', then verify the celebration spacing.

## PARENT ORDER, REMAINING (in this order)
1. Celebration line spacing - STILL OVERLAPPING ON SCREEN IN v79. v79 sets .erow line-height 1.55, margin-top 11px (dim row 16px), and #endStats already carries line-height 1.55 inline, yet the capture at v79 (/downloads/cloud-browser-20261206-035552.png) shows the join line and the dim line about 18px apart, i.e. as if line-height were 1.05. The rule is NOT inside a media query, so the suspicion is that the tab rendered a cached copy rather than v79: next run must first confirm which version the tab is actually running (read the served index.html marker from inside the page, e.g. fetch('./index.html',{cache:'no-store'}) and look for the v79 marker), then look for a second .erow rule or an inline style on the rows.
2. Map castle: the blue-roofed round building reads as a gazebo. Needs a large proper keep sprite from Tiny Swords dominating the القلعة corner.
3. Teal spiky deco at the bottom left of the ground deco row (next to a blue rock): check its crop/palette, fix or drop it.
4. The normal-difficulty run after buying the damage upgrade, with numbers. The shop click script (/tmp/buy.js) failed to find the buy button (bought:false) - fix the selector first.
5. After the map work, give the parent my own read: would someone want to conquer this map?

DROPPED BY PARENT: phone-size 390x844 captures. Every available config returns a desktop width (b 1493x900, c 1280x720, h 1280x720, selfhosted-nimble 1520x760) and the partner route is forbidden for this site. Capture at whatever width the browser gives.

## VERIFIED THIS RUN
- v78: the red bar at the champion's waist is gone; unit bars are a second pass, damaged units only, champion excluded. Capture /downloads/cloud-browser-20261206-035105.png.
- v77: champion has no in-world bar; stamina low state is dim amber; first-fight hint line shows 9s once per device (capture /downloads/cloud-browser-20261206-034855.png).

# Suyuf - state at v78 (2026-12-06)

## LIVE v78
https://hayo-eg.github.io/suyuf/?v=78

## PARENT ORDER FOR THE NEXT RUN (in this order)
1. Kill the red bar over the champion - INSTRUMENT, do not guess: log every bar draw with world position and owning entity, play one fight, read the log. Parent's pixel read: short red bar with a dark brown tail at the champion's waist pointing right, about a weapon's length; if it is a weapon sprite with the wrong tint that is the answer.
2. Celebration overlap: "انضم مقاتل جديد للجيش" collides with the dimmed line under it. Space the lines.
3. Map castle: the thing on the map reads as a blue-roofed gazebo, not a castle. Use a proper large keep/castle sprite from Tiny Swords so القلعة dominates its corner.
4. Phone-size captures of fight + map + celebration at 390x844. The parent states earlier screenshots (v53-v65) came back at exactly 390x844 from the same browser, so a config that produces that width exists. Try config-c and config-selfhosted-nimble; config-b gives 1493x900 and config-h gives 1280x720.
5. The normal-difficulty run after buying the damage upgrade (the shop-click script failed: bought:false).

## WHAT v77/v78 CHANGED
- v77: champion's in-world health bar removed (HUD bar only); low stamina is dim amber, never red; first-fight hint line "اضغط «هجوم» لما تقرب من العدو" shows 9s once per device.
- v78: unit bars moved to a second pass drawn after all sprites, drawn only when a unit is damaged, champion excluded. The red bar at the champion's waist is GONE in the v78 capture (/downloads/cloud-browser-20261206-035105.png) - most likely it was a monster's bar drawn under the champion's sprite. Still to confirm with the instrumented log as the parent asked.

# Suyuf - state at v76 (2026-12-06)

## LIVE v76
https://hayo-eg.github.io/suyuf/?v=76 (index.html, sw.js VNUM=76, manifest start_url, assets.js?v=76, env-assets.js?v=76)

## DONE AFTER THE FIRST REPORT (parent's four items)
1. Soldier spacing (v75): every team-mate keeps a personal gap - 118px in the same lane, 70px in a neighbouring lane - and slides apart instead of overlapping, including after crossing the midline. Was: same-lane only, minD 110.
2. Champion health read (v75): its own green bar, fills from the right (RTL), label "صحة البطل" plus numbers (e.g. صحة البطل ١٧٦ / ١٨٩). The bar under it is now labelled اللياقة (stamina). The old red bar with the same label was the problem.
3. Difficulty means something (v75/v76): normal keeps the head count but strengthens the monsters (damage x1.06, HP x1.18) instead of adding soldiers; button reads "عادي +". 1v1 monster damage x0.88, 3v3 x0.92.
4. Playtests on v75/v76, stage 1, fresh save, naive on-screen player (attacks when in range, never guards, never retreats):
   - 1v1: WIN, champ 185/189, 0 soldiers lost, +70 gold, 7 attacks.
   - 3v3: WIN, champ 122/189, 0 soldiers lost, +70 gold, 10 attacks.
   - normal: WIN this run at 102/189, 0 soldiers lost, +74 gold, 22 attacks. An earlier normal run on v75 (identical normal numbers) was heading to a LOSS: one soldier dead, champ 66/189, one monster left. So normal sits on the edge for naive play - roughly a coin flip.

## STILL OWED
1. "Win normal after one upgrade": buy the 40-gold damage upgrade after one win and run normal again. Not done yet.
2. Phone-width check of the new bars: this run's screenshots came from a wide lease (1493px). The bars are correct at that width; the phone media query (vitals top-right) was not re-checked.
3. First-fight hint line ("اضغط هجوم لما تقرب") - parent ordered it after the four items; not added yet.
4. One true cold offline launch of the installed PWA (no airplane mode in the cloud browser).

# Suyuf - state at v74 (2026-12-06)

## LIVE
v74 at https://hayo-eg.github.io/suyuf/?v=74 (index.html, sw.js VNUM=74, manifest start_url, assets.js?v=74, env-assets.js?v=74).

## DONE THIS RUN
1. Service worker cache fix (parent-ordered, data-loss bug):
   - sw.js only ever deletes caches whose name starts with "suyuf-", never a blanket delete.
   - Verified: seeded a fake "bono-model-parts" cache with 1 entry, then unregistered all workers, deleted every suyuf-* cache, re-registered fresh. Result: keys = ["bono-model-parts","suyuf-v73"], bono still had its 1 entry.
   - Fresh install fills the shell: 8/8 entries in suyuf-v74 (./, index.html, assets.js?v=74, env-assets.js?v=74, manifest.json, 3 icons), page controlled (navigator.serviceWorker.controller true).
   - Caveat: the cloud browser has no airplane mode, so a real cold offline launch was not executed. What was verified is that every shell entry is present in the cache and the navigation handler falls back to caches.match('./index.html'). Still owed: one true offline launch (phone or devtools offline).
   - Note: a stale sw.js served from the HTTP cache made an earlier test look broken (the running worker was still v71). Registration with {updateViaCache:'none'} reproduced a clean install. Consider adding that option to the register call in index.html.
2. Guard, visible in play: screenshot /downloads/cloud-browser-20261206-033641.png. Blocked hit: champ 189 -> 187 (2 chip), stamina 66 and falling, guard button lit, white block spark at the contact point.
3. Playtest 1, stage 1, 1v1, fresh save, on-screen buttons only:
   - WIN in ~13 s. 11 attacks, 1 hop. Champion 154/189 (lost 35). Soldiers lost 0. Gold +70 (70 total).
   - Shop at that moment: dmg 40, hp 35, stam 30, army 45 -> first upgrade after one win.
4. BUG FOUND AND FIXED (v74): monsters held a standoff slot (reach*0.86 + slot*20) that could exceed their own reach while the champion was walled at the midline 30px past centre. 3v3 stage 1 stalled with the last monster 72px away: 106 hops, 11 attacks, no damage either way, fight could never end.
   - Fix: standoff capped at min(reach*0.92, reach*0.86+slot*20); midline clamp widened from +-30 to +-90 so units can close.
5. Playtest 2, stage 1, 3v3, v74, fresh save, same naive bot (attacks whenever in reach, never guards, never retreats):
   - Monsters now engage. 2 of 3 killed, 0 soldiers lost, champion ground down 189 -> 8 and about to fall (40 attacks, 1 hop). Naive play LOSES stage 1 at 3v3 with default gear.
   - Screenshot: /downloads/cloud-browser-20261206-033905.png
6. Finding: with army=3 (the starting army) "3v3" and "normal" are the same fight - cap = min(army, diff cap) so both give champ + 2 soldiers vs 3 monsters. They only diverge after the army grows.

## VISUAL PROBLEMS SEEN IN THE 3v3 SCREENSHOT
- The two soldiers stack on top of each other once they cross the midline; the separation push (minD 110, same lane only) does not hold when lanes converge. Champion is hard to pick out of the pile.
- Champion HP bar at 8/189 reads as an almost empty red sliver, easy to misread as a full bar with a red cap.

## NEXT RUN (parent order: nothing but guard + playtests until the numbers are in)
1. Re-run stage 1 at 3v3/normal and record a full outcome (win/lose, champ HP, soldiers lost, gold) - this run left it at champ 8/189, fight still live.
2. Tune so a first-timer clears stage 1 at 1v1 without losing the champion (already true: -35 HP, 0 losses) and so 3v3/normal at stage 1 is survivable with default gear (currently a naive player loses).
3. Fix soldier stacking across the midline.
4. Still owed: one true cold offline launch of the installed PWA.
5. Unity folder parked.

# Suyuf - next build (v59)

## PARENT-ORDERED SEQUENCE (do in this order, no extra scope)
1. Asset rebuild + monster scale done properly (integer snap, not a multiplier): real Tiny Swords terrain, Nanasha parallax, Combat Spark VFX, Oakhold/Tiny Swords UI, weather overlays.
2. Real top-down campaign map screen: tap to move across territories, towns and monster camps drawn on the map, replacing the list of regions. Biggest visual jump.
3. Difficulty setting: fighters per match, 1v1 up to large.
4. Guard, and stamina that stops mashing.
5. Play end to end at least 3 times, one full run with difficulty low enough for a first-timer to finish stage 1. Report with map screen + fight + celebration screenshots.
PROMOTE/UNDERLINGS AND THE SELF-MOVING WORLD ARE NEXT STAGE - do not attempt in v59.

## Done in v59-v63 (live)
- Parallax backdrop (Nanasha castle_town / dungeon_gate by stage) + tiled Tiny Swords grass ground, deco props, foreground bank. env-assets.js wired.
- Monsters on an integer pixel grid (px per monster in MON: 2 small, 3 medium, 4 cyclops).
- Camera fits the whole formation; squad holds lanes and standoff slots; enemies clamped to their own half.
- HP bars track their own sprite height; vitals readable above a labelled control pad (نطة / تحرّك / حماية / هجوم).
- Top-down campaign map drawn on canvas from pack tiles: grass, water river, dirt road, deco, elevation shading, wooden frame. Flags + names on top.
- Battle size setting 1v1 / 3v3 / normal, saved in SAVE.diff.
- Celebration centred with clean stat rows.
- Map art from the packs: tree sprites cut by alpha bounds, mountain ridge from the Nanasha mountain layer, castle at the top right, bending river with earth banks and a bridge at the road crossing, curved roads, gold-ringed node discs with star/arrow/dot state glyphs and name plates.
- env-assets.js now also carries window.ENV3 (6 trees, castle, ridge, bridge).

## v64 map state
- Trees cut from Tree.png (6 sprites), clustered on both flanks plus a woodland line along the top edge.
- Castle on its own hill with contact shadow, biggest object on the map.
- Ridge strip removed; forest closes the land.
- Locked territories: grey ring + dot + dim plate.
- Houses (x2) and a tower beside the road in the middle.
- Next map pass if asked: castle hill is a flat blob, castle overlaps the القلعة node, top tree line reads like a hedge, houses slightly large.

## NEXT RUN: guard is in code, playtests are owed (parent order: nothing else)
Guard (v66, in index.html, committed): holding حماية costs 16 stamina per blocked blow, a held guard absorbs ~78% of the damage (22% chip) with a block FX and spark, holding it drains 16 stamina/second, stamina regenerates at 13/second when not guarding or attacking, and at zero stamina the guard breaks (state idle, "انكسر الدرع" text) so the next blow lands full. Guard only works when the attacker is in front (facingAway check already existed).

Playtest protocol to run next:
1. Set difficulty 1v1 on the map, stage 1, play with the on-screen controls only (no execute-js kills). Record: attempts to clear, champion HP at the end, soldiers lost, gold earned, shop prices at that moment.
2. Same at 3v3 and at normal.
3. Tune: stage-1 enemy HP/damage and gold, so a first-timer clears stage 1 on 1v1 without losing the champion, and shop prices are reachable in 2-3 wins.
4. Record real numbers in the report, plus what changed after each run.

## Still to do (parent order)
1. Guard: real block with stamina cost and a visible guard state (currently the button sets a state briefly).
2. Play the loop end to end at least 3 times, one full run at 1v1 so a first-timer can clear stage 1. Tune gold/HP so stage 1 is winnable and shop prices mean something.
3. Map polish: bridge tile where the road crosses the river; trees cut from Tree.png (768x576, 64px cells, trees occupy cols 0-3 rows 0-2) instead of bushes only.
4. Unity project folder + Arabic README (parked until the game holds up).

## Ready to wire (already generated)
- env-assets.js in /home/sandbox/suyuf: window.ENV2 with parallax.castle_town and parallax.dungeon_gate (5 layers each, 640x360), ground (Tilemap_Flat), elevation, water, bridge, tree, 18 deco tiles as data URIs. 700 KB. node --check passes.
- Deploy step still needed: vault token, clone, copy index.html + env-assets.js, push, bump ?v=.


## Confirmed Deceron facts (from its own store/dev pages + player reviews; video unavailable)
- Two sections: a top-down global map (tap to move/interact with towns, NPCs, enemies) and a separate 2D side-view combat screen.
- Combat: hop-only movement (short/long jumps), stamina gates attack, hop and guard. Fights run up to 10v10.
- Army: hire troops who fight beside you; promote them so they act independently as underlings.
- Progression: gear from combat and shops, stat points that affect combat AND NPC interactions; arena practice first for XP/gold, then bandits.
- World: four factions with distinct biomes/architecture, they trade and war visibly while you roam; you build your own faction or join one.
- Locations use parallax + procedural placement of the same tile sets.
- Gap vs us: no top-down map screen (ours is a list-style map), no guard, no promote/underling system, no world simulation.

## Asset rebuild order (parent-directed)
1. Tiled ground from Tiny Swords Terrain (Ground/Water/Bridge) + Nanasha parallax behind + trees/rocks/buildings depth layers. Kills the flat brown band.
2. Combat Spark VFX (64x64, 8 effects, 6 frames each) on every hit; Tiny Swords Effects/Fire where it fits.
3. HUD + panels rebuilt from Tiny Swords UI (99 files: 9-slice buttons 3 colours x 3 states, ribbons, banners, icons) or Oakhold.
4. Monster pixel grid: monsters must sit on integer multiples of a unit pixel. k = n * K_BASE * LANE_SCALE with integer n (rat n=1 ... cyclops n=2-3), replacing the current fractional 88*size/(32*bh) formula. Unit pixel == monster pixel; no blur, nearest-neighbour.
5. Weather overlay per stage (rain/snow/fog/ash).
Source packs at /home/sandbox/packs (outside repo - licences forbid redistributing the packs themselves). Inventory: ASSETS-INVENTORY.md. Record each licence in ASSET-LICENSES.md as used.

## Known defects
- Balance unproven: one honest autoplay run lost stage 1. Play stages 1-3 end to end and tune.
- No tutorial (first 60s teaches nothing).
- No hitstop / knockback / i-frames.
- 4v4+ portrait still clumps.
- Shadows are soft blobs; environment depth thin.
- Unity project folder not started (parked until art is right).
