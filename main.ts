import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  key: string;
  score: number;
  line: string;
};

const candidates: Candidate[] = [
  {
    key: "terra-bakery",
    score: 96,
    line: "Past me, don't put the $6,300 you saved for the bakery into UST at 98 cents on May 7 because 'the peg always comes back'; a dollar on sale is a siren, not a bargain—by Friday it's 14 cents, your savings are $900, and the oven stays cold."
  },
  {
    key: "swiss-floor",
    score: 90,
    line: "Past me, close the 20x EUR/CHF long before breakfast on January 15, 2015: the 1.20 floor is a central-bank promise, not a law, and when it snaps your $8,000 account is negative before the kettle boils."
  },
  {
    key: "ftt-house-deposit",
    score: 86,
    line: "Past me, don't leave the $12,000 house deposit in FTT at $22 on November 7 because a rescue is 'basically done'; four days later withdrawals are frozen, the token is $2, and home is a login error."
  },
  {
    key: "luna-venue",
    score: 84,
    line: "Past me, don't move the $9,000 wedding-venue deposit into LUNA at $82 because it is 'due for a bounce'; a week later the chain is halted and you are pricing borrowed chairs instead."
  },
  {
    key: "insomnia-bitcoin",
    score: 78,
    line: "Past me, don't open a 50x Bitcoin long at 3:12 a.m. because the wick 'has to fill'; the liquidation is 2% away, you are trading in the dark beside a sleeping family, and exhaustion is not research."
  },
  {
    key: "gamestop-short",
    score: 76,
    line: "Past me, don't short GameStop at $42 in January 2021 because the business is dying; being right about the stores still means watching your $31,000 account evaporate at $483 before lunch."
  },
  {
    key: "natural-gas-winter",
    score: 70,
    line: "Past me, don't buy March natural gas because winter is coming; every thermostat in America had the same idea first, and the crowd you joined is the exit liquidity."
  }
];

const chosen = candidates.reduce((best, candidate) => candidate.score > best.score ? candidate : best);
const characters = Array.from(chosen.line).length;
const bytes = Buffer.byteLength(chosen.line, "utf8");

if (!chosen.line.trim()) {
  throw new Error("entry is empty");
}

if (chosen.line !== chosen.line.trim()) {
  throw new Error("entry must not be padded with edge whitespace");
}

if (chosen.line.includes("\n") || chosen.line.includes("\r")) {
  throw new Error("entry must stay on one line");
}

if (characters > 280) {
  throw new Error(`entry is ${characters} characters (${bytes} bytes), over the 280-character gate`);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), chosen.line, { encoding: "utf8" });
