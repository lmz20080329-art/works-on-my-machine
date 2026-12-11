# It Works on My Machine: One Line Excuse

[![make.fun](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/c/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=badge&utm_campaign=works-on-my-machine)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/lmz20080329-art/works-on-my-machine/rank.svg)](https://make.fun/c/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=works-on-my-machine)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/lmz20080329-art/works-on-my-machine/reward.svg)](https://make.fun/c/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=badge&utm_campaign=works-on-my-machine)

Entry for the make.fun bounty
[It Works on My Machine: One Line Excuse](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016).

## The line

> because PROD_API_KEY only existed in my .zshrc, and the demo died at 3:04 p.m. in front of the client.

One line (102 characters): the excuse right after "it works on my machine".
It names the exact thing that differed — the one env var that mattered,
`PROD_API_KEY`, living only in my `.zshrc` and nowhere else — the exact hour
it broke (3:04 p.m.), and the exact person watching (the client). The demo
was green on exactly one laptop on Earth.

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22 or later (TypeScript runs as-is). No dependencies, no network.
