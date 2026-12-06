import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line answering: by the end of 2027, who earns more — AI agents or humans?
// Side: AI agents. Mechanism: one support bot answers a thousand paid
// tickets at once, and the firm that owns it banks the payroll that once
// paid a thousand humans — clients pay per ticket, not per person.
const line =
  "By end of 2027, AI agents earn more: one support bot answers a thousand tickets at once while its owner banks the payroll of a thousand humans — clients pay per ticket, not per person.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
