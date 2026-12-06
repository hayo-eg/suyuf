# Suyuf — state

Live: v93 — https://hayo-eg.github.io/suyuf/?v=93

## Parent's ordered queue
1. Army growth through promotion — DONE at v95. Ranks: مجند (sword pawn) / محارب (axe pawn, 50g) /
   فارس (lancer knight, 110g). Stats: hp x1.30 per rank, dmg x1.24 per rank, laneStick 0.10.
   Badge: gold-edged dark plate above the head, one chevron per rank, anchored per kind via
   BADGE_OFF in index.html (pawns 1.55, lancer 2.42 in sprite-size units).
2. Monster variety per region — NOT STARTED.
   Monster kinds with full sprite sets already in assets.js: cactus, crab, cyclops, fire_imp, frog,
   haunted_sword, mimic, mole, owl, rat, scorpion, sandworm (each idle/move/attack/hit/death).
   STAGES (index.html ~line 970) already name region-appropriate monsters; the work is making each
   region look distinct (art/scale/palette, more monsters from the Willosuna pack), not just renaming.
3. Staged first-fight tutorial — NOT STARTED. Replaces the single #hint line (9 s, once per device, key suyuf-hint)
   with attack -> guard -> hop, advancing as the fight goes on.

## Deploy recipe
- Edit files in /home/sandbox/suyuf, bump ?v=N in index.html + manifest.json and VNUM in sw.js.
- Extract the last <script> block to /tmp/game.js and `node --check`.
- cp changed files into /tmp/repo, `git add -A`, commit, `git push -q origin HEAD:main`.
- Poll `curl -s "https://hayo-eg.github.io/suyuf/sw.js?x=$RANDOM" | grep -c "VNUM='NN'"` until 1 (30-90 s).
- In the browser, if a marker string is missing from the loaded HTML, delete all caches + unregister SW + reload.

## Test scripts (workspace box /tmp)
- chev.js: sets SAVE.ranks, starts a 3v3 fight, drives the bot, returns unit kinds/stats.
- run3b.js / run1b.js / run0b.js: fight bots. promo1.js / promo2.js: promote flow. buy2.js: shop.
