// Entry for the make.fun bounty "Defend Your Weirdest Food Combo in One Line".
// The program writes a single line (136 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Vanilla ice cream drowned in soy sauce isn't madness—it's just salted caramel that stopped pretending to be subtle and discovered umami.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
