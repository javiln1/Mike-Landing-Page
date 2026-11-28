// Copies GSAP from node_modules into the template, so renders work offline.
import { cpSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
mkdirSync(join(root, "template/assets/vendor"), { recursive: true });
cpSync(join(root, "node_modules/gsap/dist/gsap.min.js"), join(root, "template/assets/vendor/gsap.min.js"));
