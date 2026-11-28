// Entrega do Caderno Lume: copia app/ e screenshots/ para a pasta de saída e grava
// dossier.json com a biblioteca do kit, sem carimbo de hora, para as duas execuções baterem.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function entryRoot(): string {
  return fileURLToPath(new URL(".", import.meta.url));
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function requireIndex(root: string): void {
  const index = join(root, "app", "index.html");
  if (!existsSync(index)) throw new Error(`Caderno Lume: falta ${index}`);
}

function copySite(root: string, out: string): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(root, "app"), join(out, "app"), { recursive: true });
  mkdirSync(join(out, "screenshots"), { recursive: true });
  const shots = join(root, "screenshots");
  if (existsSync(shots)) cpSync(shots, join(out, "screenshots"), { recursive: true });
}

function writeDossier(out: string): void {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, DOSSIER_CAPS));
}

const root = entryRoot();
requireIndex(root);
const out = outputDir();
copySite(root, out);
writeDossier(out);
