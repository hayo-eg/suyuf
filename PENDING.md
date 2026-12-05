# Suyuf - next build (v59)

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
