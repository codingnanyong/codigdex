import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { auditQuizProgression } from "../../web/lib/learning/progressionAudit";

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(await auditQuizProgression(), null, 2) + "\n");
}
