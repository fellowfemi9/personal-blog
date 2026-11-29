// Emits the AI-BOM as JSON (CI artifact). Source of truth: lib/securityProgram.ts
import { writeFileSync } from "node:fs";
import { AI_BOM, LAST_REVIEWED } from "../lib/securityProgram.ts";
writeFileSync(process.argv[2] ?? "ai-bom.json", JSON.stringify({ ...AI_BOM, lastReviewed: LAST_REVIEWED, generated: new Date().toISOString() }, null, 2));
