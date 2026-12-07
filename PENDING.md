# Suyuf — state

Live: v108 — https://hayo-eg.github.io/suyuf/?v=108

## Parent's ordered queue
1. Army growth through promotion — DONE at v95. Ranks: مجند (sword pawn) / محارب (axe pawn, 50g) /
   فارس (lancer knight, 110g). Stats: hp x1.30 per rank, dmg x1.24 per rank, laneStick 0.10.
   Badge: gold-edged dark plate above the head, one chevron per rank, anchored per kind via
   BADGE_OFF in index.html (pawns 1.55, lancer 2.42 in sprite-size units).
2. Monster variety per region — DONE at v96-v98 (per-region roster, msz size multiplier 0.92-1.15,
   per-region tint, stone gate backdrop + stone ground from stage 3 on; near-ground hedge bands made
   stone at v100).
   Monster kinds with full sprite sets already in assets.js: cactus, crab, cyclops, fire_imp, frog,
   haunted_sword, mimic, mole, owl, rat, scorpion, sandworm (each idle/move/attack/hit/death).
   STAGES (index.html ~line 970) already name region-appropriate monsters; the work is making each
   region look distinct (art/scale/palette, more monsters from the Willosuna pack), not just renaming.
3. Staged first-fight tutorial — DONE at v99, polished at v101. TUT/TUT_TEXT/tutMaybeStart/tutAdvance/
   tutEnd in index.html; three lessons (attack, guard, hop), one at a time, advance only on the real
   action, 15 s fallback each, key suyuf-tut, clears on battle end, 16 px text with wrapping.


## Creator + panel work (v102-v108)
- Result panel (v102): solid gold-bordered card, no sprite bleed; empty kills line dropped; fits 360x740 with no scroll.
- Tutorial line moved to the top of the screen (v104) so it never sits over the champion.
- Creator (v103): armour colour row, look persists in SAVE.look, name shown in the health bar, stamina bar and victory panel (v105).
- Creator layout (v105): 8, then 9 rows all visible at 360x740, no scrolling (rows compacted, preview shrinks under 800px height).
- Helmet row (v106): بدون / عادية / بريشة كبيرة, baked from the sprite crest pixels.
- Numerals (v107-v108): height percent and floating damage numbers now Arabic-Indic; everything else already was.

## Next on the creator
1. Cape row: a cloth panel behind the shoulders. Must be baked from sprite pixels (tint the back-facing cloth), not a drawn rectangle.
2. More helmet shapes (a horned helm and a hood) on top of the existing crest logic.
3. Then: map screen check at phone width, since it was last captured before the numeral sweep.

- v109-v120 (reported as v120): character creator now has 10 rows — الاسم، الطول، لون البشرة، الشعر، لون الشعر، شعر الوجه، الخوذة، الرداء، لون الدروع، الفصيل — and fits 360x740 with no scroll.
  - Cape row (6 cloth colours) painted only into empty pixels behind the shoulder.
  - Helmet row now 5 values: عادية، ريشة، ريشة أطول، بقرون، قلنسوة.
  - Helmet plume is drawn with a dark navy outline: erase the outline (scan crest colour before zeroing alpha) or a dark curl stays beside the head.
  - Helm is anchored to the face mask (cx/half computed AFTER the pixel loop), never to the sprite bbox, or the shield drags the horns off the head.

- v121-v123 (reported as v123): campaign loop verified end to end at 360x740 — title, map/army screen, stage, victory panel with level-up, back to map, next land.
  - FIXED: updateUnit drained stamina on every unit every frame (-16/s) on top of the attack cost, so fighters ran dry and fights stalled for a minute with one monster left. Guard now drains, idle refills.
  - Stage XP raised (60/95/130/165/205) and xpNeed lowered to 50+35*(lvl-1): one stage win = one champion level.
  - mapSel resets after a win so the map reopens on the next land with «اهجم», not «أعد المعركة».
  - Verified: two wins in a row (stage 1 then 2), level 1→2→3, gold 0→74→169, army 3→4→5, pawnAxe unlock, shop purchase (حامل الرمح 85), save survives reload.

- v124-v127 (reported as v127): campaign played to the end.
  - FIXED: the castle could never be taken. Progress was read from SAVE.stage, so the last win left it at 4/5, the castle got no star and the empire bar stuck at 80%. Added SAVE.wins (with migration from stage) and isHeld(); the empire line now reaches «إمبراطور!».
  - FIXED: with 7-8 soldiers the army list squeezed the campaign map to a sliver. The list scrolls (max-height min(126px,19vh)), #mapWrap is flex:0 0 auto, and a line above reads «أفراد جيشك: N · اسحب للأسفل ↓».
  - Balance note: القلعة is beatable only with careful guard-on-windup play; the champion dies fast to the cyclops, and champion death ends the battle with 7 soldiers alive. Open question for the parent: keep champion death = defeat, or let the army fight on.
  - Deploy reminder: bump VNUM in sw.js AND ?v= in index.html together; Pages lags 30-90 s (curl the served sw.js for the marker).
  - Cloud browser: set the phone viewport with `cloud_browser set-viewport --width 360 --height 740 --mobile` (it takes no --tab-id).

- IMPORTANT, v130 aftermath: the ?v= query string does NOT pin a build. It is only a cache-buster on the script tags; Pages serves one index.html, so every versioned link opens whatever is live. Live was restored to the verified v127 build (index.html + sw.js from commit 48801d4) with a <meta name="suyuf-build"> tag so a build can be identified from outside. Tuning commits 017ae84 (v128), 846dbbf (v129), 188ea90 (v130) are parked in history, unverified, NOT shipped.
  - NEXT: publish each release under its own immutable path (/suyuf/rNNN/) so a link provably serves one build; stop relying on ?v=.
- Measured difficulty (realistic builds, bot6 guarding on windup):
  - الكهوف lvl3 army5 dmg1 hp1: won 17 s, champion 69% hp, lost 1 soldier (too easy)
  - السور lvl4 army6 dmg2 hp2: won 11 s, champion 70% hp, no losses (too easy)
  - القلعة lvl5 army7 dmg2 hp2: LOST, champion fell with 2 soldiers alive and only the last cyclops left (a cliff)
  - v130's per-stage table (hp 1.0/1.15/1.50/1.80/2.00, dm 1.0/1.06/1.18/1.26/1.20) is a guess from those numbers and needs a real pass.
- Boss readability: at phone size the cyclops looks like one more monster; v130 only scaled him (size 1.25 -> 1.55) and that alone is not enough. Needs a real tell (size + something that marks him as the centrepiece).
- Do not change the rule that a fallen champion ends the fight (user's call, pending).

## Deploy recipe
- Edit files in /home/sandbox/suyuf, bump ?v=N in index.html + manifest.json and VNUM in sw.js.
- Extract the last <script> block to /tmp/game.js and `node --check`.
- cp changed files into /tmp/repo, `git add -A`, commit, `git push -q origin HEAD:main`.
- Poll `curl -s "https://hayo-eg.github.io/suyuf/sw.js?x=$RANDOM" | grep -c "VNUM='NN'"` until 1 (30-90 s).
- In the browser, if a marker string is missing from the loaded HTML, delete all caches + unregister SW + reload.

## Test scripts (workspace box /tmp)
- chev.js: sets SAVE.ranks, starts a 3v3 fight, drives the bot, returns unit kinds/stats.
- run3b.js / run1b.js / run0b.js: fight bots. promo1.js / promo2.js: promote flow. buy2.js: shop.
