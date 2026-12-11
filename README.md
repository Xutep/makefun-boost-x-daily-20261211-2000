# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/Xutep/makefun-boost-x-daily-20261211-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/Xutep/makefun-boost-x-daily-20261211-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261211-2000)
on [make.fun](https://make.fun).

`POSTS.json` lists up to 4 public X posts, each a quote of (or direct reply
to) a different @makefunai pool post. `main.ts` (Node 22, stdlib only)
validates and normalizes that list deterministically and writes the result
to the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Placeholder entries in `POSTS.json` are replaced with the real post URLs
before submission.
