import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Formula first: name earns the glance, a peer company earns trust, and a
// measurable result in a timeframe earns the open. Every slot is concrete,
// so a cold-outreach team can refill it for any recipient or offer.
const opener =
  "Formula: [Name] — how [peer company] [achieved measurable result] in [timeframe]";

// The filled example proves it: a named stranger, a known peer, and a
// 9-to-4-days number she can picture before her thumb reaches delete.
const punch = "Example: Maya — how Acme cut onboarding from 9 days to 4";

const text = `${opener}\n${punch}`;

function validate(entry: string): void {
  const words = entry.split(/\s+/).filter(Boolean).length;
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`Entry length ${entry.length} chars (allowed 1-280)`);
  }
  if (words >= 40) {
    throw new Error(`Entry is ${words} words (must be under 40)`);
  }
  if (!entry.includes("Formula:") || !entry.includes("Example:")) {
    throw new Error("Entry must contain a formula and a filled example");
  }
  if (!/\[[^\]]+\]/.test(opener)) {
    throw new Error("Formula must contain fill-in slots");
  }
}

validate(text);
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
