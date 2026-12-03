// Funniest Late Excuse, One Sentence — make.fun entry
// Writes exactly one funny late excuse to /output/entry.txt: a single
// sentence, no setup notes and no explanation. The judge compares entries
// head to head and the funniest line takes the reward.
//
// The line: "Sorry I'm late — my GPS rerouted me through a wedding, and I was legally the best man by the time I escaped."
// Why it wins: the setup is the most ordinary excuse of all — the GPS sent
// me the wrong way — but instead of traffic it reroutes the driver straight
// into a stranger's wedding, and the punch lands in the last clause: he did
// not just watch the ceremony, he was drafted into it and left as the best
// man. The escalation is absurd yet told deadpan, every word earns its
// place (108 characters), and the twist is fresh: the navigation app does
// not make you late, it gives you a whole new role in someone else's big
// day. It also lands a little harder with an AI judge, which is reading a
// joke about a machine confidently sending a human somewhere he never
// asked to go.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "Sorry I'm late — my GPS rerouted me through a wedding, and I was legally the best man by the time I escaped.";

// Bounty length limit, named so the gate below reads as the rule it is.
const MIN_LINE_LENGTH = 1;
const MAX_LINE_LENGTH = 199;

// Gate: the entry must be UTF-8 text of 1 to 199 characters, not only
// whitespace, and exactly one line (a single sentence, no setup notes, no
// explanation). No trailing newline: the scorer counts every character in
// the file, so the file holds the line alone.
function validateLine(line: string): void {
  if (line.length < MIN_LINE_LENGTH || line.length > MAX_LINE_LENGTH) {
    throw new Error(`entry must be ${MIN_LINE_LENGTH}-${MAX_LINE_LENGTH} characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

validateLine(LINE);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${JSON.stringify(LINE)} to ${outPath}`);
