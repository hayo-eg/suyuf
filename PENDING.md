# Suyuf — state

Live: v93 — https://hayo-eg.github.io/suyuf/?v=93

## Parent's ordered queue
1. Army growth through promotion — DONE (v88 stats/list, v91 badge above head, v92/v93 per-rank art + chevron badge).
   Known defect: the rank badge's height uses one formula (gy - z - d*1.55 - 2) for every kind.
   It reads right over the axe pawn (rank 1) but sits too high over the taller lancer (rank 2).
   Fix: anchor the badge on the sprite's drawn top per kind, i.e. same anchor the health bar uses, then re-capture.
2. Monster variety per region — NOT STARTED.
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
