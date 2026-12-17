// Just One More Dependency — angle: the package is emotional support,
// not functionality; maintaining your own three lines feels too adult.
// Revised: named the exact stdlib call to make the laziness specific.
import { writeFileSync, mkdirSync } from "node:fs";

const pkg = "is-left-pad-for-my-feelings";
const line =
  `I only need one more package, ${pkg}, because writing padStart ` +
  "myself would make this project look maintained.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line.length, line);
