import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const subjects = [
  "[Name], a sample for [Company]?",
  "[Company]'s [task] in [time]?",
  "Saw [signal] — one idea",
  "[Peer] cut [task] to [result]",
  "Wrong person for [task]?",
];

const opener =
  "Hi [Name] — saw [signal: launch, hire, post] at [Company]. " +
  "Teams at that point usually lose [hours/$] on [task] right when [moment] hits.";

const proof =
  "[Product] turns [input] into [output] in [time]. " +
  "[Peer] used it to [measurable result] without [pain: extra hire, tool switch].";

const cta =
  'Reply "sample" and I\'ll send a one-page version made for [Company] — no call, judge it in 2 minutes.';

const ps =
  "P.S. Not your patch? Forward this to whoever owns [task]; the sample still works.";

const followUp =
  "Day 3 follow-up: Hi [Name], floating this up — the one-page sample for [Company] is ready to send. " +
  'Reply "sample" and it\'s yours; reply "no" and I\'ll close the loop, no hard feelings.';

const fillKey =
  "Fill once: [signal]=what changed, [task]=manual job it creates, " +
  "[Peer]=similar customer, [result]=number they hit.";

const sections = [
  fillKey,
  "",
  "SUBJECTS (pick one):",
  ...subjects.map((s, i) => `${i + 1}. ${s}`),
  "",
  "EMAIL:",
  opener,
  "",
  proof,
  "",
  cta,
  "",
  ps,
  "",
  "— [You], [Product]",
  "",
  "FOLLOW-UP:",
  followUp,
];

const entry = sections.join("\n") + "\n";

function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside 1..1000`);
  }
  for (const label of ["SUBJECTS", "EMAIL:", "FOLLOW-UP:"]) {
    if (!text.includes(label)) throw new Error(`missing section ${label}`);
  }
  for (const blank of ["[Name]", "[Company]", "[task]", "[Product]"]) {
    if (!text.includes(blank)) throw new Error(`missing placeholder ${blank}`);
  }
  if (subjects.length < 3) throw new Error("need several subject variants");
  const unique = new Set(subjects);
  if (unique.size !== subjects.length) throw new Error("subjects must be distinct");
  if (!cta.includes('Reply "sample"')) throw new Error("CTA must be one clear reply");
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
let target = outDir;
try {
  mkdirSync(target, { recursive: true });
} catch {
  target = join(process.cwd(), "output");
  mkdirSync(target, { recursive: true });
}
writeFileSync(join(target, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(target, "entry.txt")}`);
