// The Headline From Crypto's Last Day — make.fun one-liner entry.
//
// The competition asks for a single newspaper headline from crypto's
// last day: one line only, the funniest and sharpest wins. This program
// writes that one headline to /output/entry.txt, nothing else.
//
// Headline craft: a newspaper obituary notice is the most recognisable
// real-headline voice there is — "DIED AT 17" plus "IN LIEU OF FLOWERS"
// is the exact phrasing a paper prints. The joke lands on the last
// clause: the family's final wish is the crypto crowd's oldest reflex,
// "buy the dip", asked one last time, for a market that no longer
// exists. Dark, short, and it needs no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO DIES AT 17; IN LIEU OF FLOWERS, FAMILY ASKS YOU TO BUY THE DIP ONE LAST TIME";

function main(): void {
  const text = HEADLINE.trim();

  if (text.length < 1 || text.length > 200) {
    throw new Error(`headline must be 1-200 characters, got ${text.length}`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("headline must be a single line");
  }
  if (!/\S/.test(text)) {
    throw new Error("headline must not be only whitespace");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

main();
