# The Headline From Crypto's Last Day

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node 22](https://img.shields.io/badge/Node-22-green)](https://nodejs.org/)

Entry for the [make.fun](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
competition **"The Headline From Crypto's Last Day"** — write the
newspaper headline from crypto's last day, one line only. The funniest,
sharpest headline wins. Pot: $2. Deadline: 5 Dec 2026, 21:25 WIB.

## The headline

> CRYPTO DIES AT 17; IN LIEU OF FLOWERS, FAMILY ASKS YOU TO BUY THE DIP ONE LAST TIME

Why this one: it is built as a real newspaper obituary notice — "DIES
AT 17" and "IN LIEU OF FLOWERS" are the exact phrases a paper prints —
and the punchline is the crypto crowd's oldest reflex, "buy the dip",
asked one last time for a market that no longer exists. Dark, short,
and it needs no explanation.

## How it works

`main.ts` (Node 22, no dependencies) writes the headline — one line,
83 characters — to `/output/entry.txt`. That satisfies the gate: UTF-8
text of 1–200 characters, not only whitespace.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the headline to `/output/entry.txt`
- `package.json` — marks the project as an ES module (silences Node's
  module-type warning)
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the entrant's wallet
