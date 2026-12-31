/* Esculpe a cabeça holográfica da abertura e grava js/head-data.js.
   Uso: node tools/build-head.mjs
   O formato é definido por volumes simples somados; aqui guardamos só a distância
   do centro até a superfície em cada direção (metade do rosto, o outro lado é espelhado).
   Assim o site não precisa calcular nem baixar um modelo 3D pesado. */
import { writeFileSync } from "node:fs";

export const COLS = 80, ROWS = 150, MAX = 2.4, CENTER = 0.1;
const len = Math.hypot;
const ell = (x, y, z, cx, cy, cz, a, b, c) => {
  x -= cx; y -= cy; z -= cz;
  const k0 = len(x / a, y / b, z / c), k1 = len(x / (a * a), y / (b * b), z / (c * c));
  return k1 ? (k0 * (k0 - 1)) / k1 : -Math.min(a, b, c);
};
const cap = (x, y, z, a, b, r) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], p = [x - a[0], y - a[1], z - a[2]];
  const h = Math.max(0, Math.min(1, (p[0] * d[0] + p[1] * d[1] + p[2] * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)));
  return len(p[0] - d[0] * h, p[1] - d[1] * h, p[2] - d[2] * h) - r;
};
const join = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4; };
const carve = (a, b, k) => -join(-a, b, k);

function sdf(x, y, z) { // x >= 0 (simétrico)
  let d = ell(x, y, z, 0, 0.4, -0.14, 0.76, 0.76, 0.93);              // crânio
  d = join(d, ell(x, y, z, 0, -0.16, 0.24, 0.58, 0.86, 0.6), 0.25);    // face
  d = join(d, ell(x, y, z, 0.3, -0.62, 0.12, 0.24, 0.24, 0.36), 0.22); // mandíbula
  d = join(d, ell(x, y, z, 0, -0.86, 0.56, 0.2, 0.15, 0.17), 0.2);     // queixo
  d = join(d, ell(x, y, z, 0.37, -0.12, 0.56, 0.18, 0.13, 0.18), 0.2); // maçã do rosto
  d = join(d, ell(x, y, z, 0.24, 0.27, 0.71, 0.22, 0.05, 0.09), 0.2); // sobrancelha
  d = carve(d, ell(x, y, z, 0.28, 0.1, 0.96, 0.2, 0.13, 0.18), 0.12);  // órbita
  d = join(d, ell(x, y, z, 0.28, 0.09, 0.67, 0.145, 0.125, 0.14), 0.03); // olho
  d = join(d, cap(x, y, z, [0, 0.24, 0.83], [0, -0.2, 1.0], 0.06), 0.1); // nariz
  d = join(d, ell(x, y, z, 0, -0.22, 1.0, 0.085, 0.075, 0.1), 0.07);
  d = join(d, ell(x, y, z, 0.1, -0.25, 0.9, 0.06, 0.055, 0.08), 0.05); // narina
  const ly = y - x * x * 1.1; // cantos da boca levemente para cima
  d = join(d, ell(x, ly, z, 0.04, -0.485, 0.80, 0.15, 0.034, 0.09), 0.07); // lábios
  d = join(d, ell(x, ly, z, 0, -0.565, 0.79, 0.14, 0.04, 0.095), 0.07);
  d = carve(d, ell(x, ly, z, 0, -0.523, 0.9, 0.2, 0.01, 0.06), 0.035);
  d = join(d, ell(x, y, z, 0.79, 0.04, -0.12, 0.07, 0.23, 0.14), 0.06); // orelha
  d = join(d, cap(x, y, z, [0, -0.6, -0.2], [0, -2.6, -0.32], 0.4), 0.2); // pescoço
  return d;
}

const out = new Uint16Array((COLS + 1) * (ROWS + 1));
for (let j = 0; j <= ROWS; j++) {
  const th = (Math.PI * j) / ROWS;
  for (let i = 0; i <= COLS; i++) {
    const ph = Math.PI * Math.pow(i / COLS, 1.45); // mais detalhe na frente do rosto
    const dx = Math.sin(th) * Math.sin(ph), dy = Math.cos(th), dz = Math.sin(th) * Math.cos(ph);
    // de fora para dentro: encontra a casca externa
    let t = MAX;
    for (let k = 0; k < 400; k++) {
      const d = sdf(dx * t, CENTER + dy * t, dz * t);
      if (d < 0.0004 || t <= 0) break;
      t -= d * 0.5;
    }
    out[j * (COLS + 1) + i] = Math.round((Math.max(0, t) / MAX) * 65535);
  }
}
const b64 = Buffer.from(out.buffer).toString("base64");
writeFileSync(new URL("../js/head-data.js", import.meta.url), `/* Gerado por tools/build-head.mjs. Não edite à mão. */\nwindow.HEAD_DATA = { cols: ${COLS}, rows: ${ROWS}, max: ${MAX}, center: ${CENTER}, d: "${b64}" };\n`);
console.log("head-data.js", b64.length);
