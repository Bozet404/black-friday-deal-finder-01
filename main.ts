// Bargain Beacon entrypoint: hands the site in to the grader.
// One job: copy app/ and screenshots/ from this repository into the
// output directory and write the dossier buildDossier computes from
// them. Standard library only; no network, no install step.
//
// The output directory is created only when it is missing, and it is
// never deleted: the grader mounts it, so removing it would fail.

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

for (const needed of ["app", "screenshots"]) {
  const path = join(repoRoot, needed);
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error("missing " + needed + "/ in " + repoRoot);
  }
}

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});

writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("wrote " + join(outDir, "dossier.json") + " (" + dossier.length + " bytes)");
