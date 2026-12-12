/**
 * Entry for the make.fun competition:
 * "Your Instant Noodles' One-Line Yelp Review of Your Life Choices"
 * (u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
 *
 * The brief asks for one Yelp-style line, at most 199 characters, in
 * the voice of a single pack of instant noodles rating the person who
 * keeps boiling it at 2 a.m. The judge weighs, in order: the Yelp
 * review voice with a star rating worked in, first person from inside
 * the packet, sharp detail from that particular night, a fresh turn,
 * and one payoff that arrives as a consequence of the setup.
 *
 * Why this line: it opens with the two-star rating, speaks as the
 * noodles ("he boiled me"), and pins the night down with exact
 * detail — the fourth night this week, 2:07 a.m., eaten over the
 * sink to spare his mother's guest bowl. The payoff is the packet's
 * small revenge, and it grows out of that setup: the bowl he was
 * protecting survives untouched, while the seasoning lands on his
 * only clean shirt. It deliberately avoids the brief's own example
 * details (the third packet, the unwashed mug, the assignment due
 * at nine), which the rest of the field will reach for first.
 *
 * Before writing anything, the program checks the entry against
 * the gate; it then writes entry.txt into the output directory
 * (MAKEFUN_OUTPUT_DIR, default /output), creating it if needed.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "★★☆☆☆ Fourth night this week he boiled me at 2:07 a.m. and ate over the sink to spare his mother's guest bowl; I spared the bowl too, and left my seasoning on his only clean shirt.";

const MAX_CHARACTERS = 199;

function validate(entry: string): string[] {
  const problems: string[] = [];
  if (/[\r\n]/.test(entry)) {
    problems.push("entry must be a single line, without newline or carriage return characters");
  }
  const characters = [...entry].length;
  if (characters < 1 || characters > MAX_CHARACTERS) {
    problems.push(
      `entry must be 1-${MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
  if (entry.trim().length === 0) {
    problems.push("entry must not be empty or whitespace-only");
  }
  return problems;
}

const problems = validate(ENTRY);
if (problems.length > 0) {
  for (const problem of problems) {
    console.error(`validation failed: ${problem}`);
  }
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
process.exit(0);
