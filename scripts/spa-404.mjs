#!/usr/bin/env node
/* Fallback SPA per host statici (es. GitHub Pages): serve index.html
   anche sulle rotte profonde copiandolo in 404.html. */
import { copyFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
try {
  await copyFile(resolve(ROOT, "dist/index.html"), resolve(ROOT, "dist/404.html"));
  console.log("dist/404.html creato (fallback SPA).");
} catch {
  // dist non ancora costruito: ignora.
}
