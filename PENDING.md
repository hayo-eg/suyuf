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
