# Boost X Dec 11 — 4 quote posts from @yorstan_id

[![Boost X Dec 11 — make.fun](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/yorstann/boost-x-1211/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/yorstann/boost-x-1211/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the [Boost X Dec 11 bounty](https://make.fun/bounty/boost-x-daily-20261211-2000): four quote posts on X, each answering a different @makefunai pool post, each carrying one distinct play code, all posted from the public account @yorstan_id on Dec 12, 2026 (04:02–04:07 WIB), after the round opened. Every answered @makefunai post was liked from the same account, and the likes stay up until the results are out.

## The posts

| # | Quote post | Answers (@makefunai) | Liked |
|---|-----------|----------------------|-------|
| 1 | https://x.com/yorstan_id/status/2131494809802252722 | 2131489818538557641 — token launch radar bounty, $1,325 | yes |
| 2 | https://x.com/yorstan_id/status/2131495297817976996 | 2131489503575740727 — WalletFeed / Phil Harrison, $500 MRR | yes |
| 3 | https://x.com/yorstan_id/status/2131495630875079060 | 2130578809975886163 — hand in agent transcripts for the token launch radar bounty | yes |
| 4 | https://x.com/yorstan_id/status/2131496103766020151 | 2130578511681470745 — Aaron Francis / Solo, built without opening an IDE | yes |

## How the entrypoint works

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks it holds 1–4 distinct X post addresses all from one account, clears only the contents of the output directory (never the directory itself), copies the file byte-for-byte into it, and verifies the copy with a SHA-256 digest. Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts themselves from X.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It must finish with exit code 0 and write the same bytes on every run.
