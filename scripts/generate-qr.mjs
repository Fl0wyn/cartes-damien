/**
 * Génère les 4 QR codes (PNG + SVG) dans /public/qr/.
 *
 * Usage :
 *   node scripts/generate-qr.mjs https://mon-site.vercel.app
 *
 * Si aucune URL n'est passée, utilise http://localhost:3000 (pour tester).
 * Chaque QR pointe vers /carte/1 ... /carte/4.
 */
import QRCode from "qrcode";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const outDir = join(process.cwd(), "public", "qr");

// Couleurs assorties au thème (encre nuit sur fond clair pour scan fiable)
const options = {
  margin: 2,
  width: 1024,
  color: { dark: "#1a1830", light: "#ffffff" },
  errorCorrectionLevel: "H", // tolère un logo / une déco par-dessus
};

await mkdir(outDir, { recursive: true });

for (let n = 1; n <= 4; n++) {
  const url = `${base}/carte/${n}`;
  await QRCode.toFile(join(outDir, `carte-${n}.png`), url, options);
  const svg = await QRCode.toString(url, { ...options, type: "svg" });
  await writeFile(join(outDir, `carte-${n}.svg`), svg, "utf8");
  console.log(`✓ Carte ${n}  →  ${url}`);
}

console.log(`\nQR codes générés dans public/qr/  (base : ${base})`);
console.log("Astuce : relance avec ton URL de prod avant d'imprimer !");
