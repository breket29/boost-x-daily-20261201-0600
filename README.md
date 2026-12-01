# Boost make.fun's newest posts on X — 1 December 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/breket29/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/breket29/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

An entry for the [boost-x-daily-20261201-0600](https://make.fun/bounty/boost-x-daily-20261201-0600) bounty on make.fun ($100, top 50 paid places): four posts of my own on X, each a direct reply to a different one of @makefunai's newest posts, each carrying @makefunai, make.fun and my play code.

## The four posts

| # | My post | Answers @makefunai |
|---|---------|--------------------|
| 1 | https://x.com/breket92194/status/2127649393885188268 | https://x.com/makefunai/status/2127044505199390762 (coolest art) |
| 2 | https://x.com/breket92194/status/2127649621149438031 | https://x.com/makefunai/status/2127104272399556754 (TikTok ads) |
| 3 | https://x.com/breket92194/status/2127649795514966099 | https://x.com/makefunai/status/2127164702958498053 (Suika game) |
| 4 | https://x.com/breket92194/status/2127649947528949932 | https://x.com/makefunai/status/2127165006102057234 (best game) |

All four were posted from the public X account @breket92194 on 1 December 2026, each as a direct reply under a different @makefunai pool post (pool floor: https://x.com/makefunai/status/2127044154693984262). Every post's own words carry @makefunai and make.fun plus the play code `makefun-moon-lollipop-carousel`.

## Scoring

The house reads each post through FxTwitter: 2 points per repost and per quote received, 1 point per like, summed over the four posts. The top 50 share $100.

## The program

`main.ts` (Node 22, standard library only) validates the handed-in list: it reads `POSTS.json`, checks each post is from @breket92194, was posted inside the entry window, answers a distinct @makefunai pool post at or after the floor, and carries @makefunai and/or make.fun plus the play code — then copies `POSTS.json` to the output directory and exits 0.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
