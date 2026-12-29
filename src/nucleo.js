/* ══ Núcleo de la 8262: criterios de decisión, información, modelo lineal de dos variables, reglas y umbral. Lógica pura. ══ */
/* matriz de beneficios: filas = alternativas, columnas = estados */
const idxMax = a => a.indexOf(Math.max(...a)), idxMin = a => a.indexOf(Math.min(...a));
const CRITERIO = {
  wald: M => M.map(f => Math.min(...f)), maximax: M => M.map(f => Math.max(...f)), laplace: M => M.map(media),
  hurwicz: (M, al) => M.map(f => al * Math.max(...f) + (1 - al) * Math.min(...f)),
  savage: M => { const mx = M[0].map((_x, j) => Math.max(...M.map(f => f[j]))); return M.map(f => Math.max(...f.map((v, j) => mx[j] - v))); }   // mayor arrepentimiento: se minimiza
};
const arrepent = M => { const mx = M[0].map((_x, j) => Math.max(...M.map(f => f[j]))); return M.map(f => f.map((v, j) => mx[j] - v)); };
const elegida = (M, c, al) => { const v = CRITERIO[c](M, al); return c === 'savage' ? idxMin(v) : idxMax(v); };
/* riesgo: lanzar (g si va bien, −d si va mal) o no lanzar (0) */
const valorEsp = (f, p) => suma(f.map((v, j) => v * p[j]));
function valorInfo(p, g, d, sens, esp) {
  const ve = p * g - (1 - p) * d, sin = Math.max(0, ve), perf = p * g, pPos = p * sens + (1 - p) * (1 - esp), post = pPos > 0 ? p * sens / pPos : 0, postN = pPos < 1 ? p * (1 - sens) / (1 - pPos) : 0;
  const r = q => Math.max(0, q * g - (1 - q) * d), con = pPos * r(post) + (1 - pPos) * r(postN);
  return {ve, sin, perf, vepi: perf - sin, pPos, post, postN, con, vemi: Math.max(0, con - sin)};
}
/* modelo lineal: máx c·x, A x ≤ b, x ≥ 0 (dos variables, por vértices) */
function lp2(c, A, b) {
  const R0 = [...A.map((a, i) => [...a, b[i]]), [-1, 0, 0], [0, -1, 0]], V = [];
  for (let i = 0; i < R0.length; i++) for (let j = i + 1; j < R0.length; j++) { const [a1, b1, c1] = R0[i], [a2, b2, c2] = R0[j], D = a1 * b2 - a2 * b1; if (Math.abs(D) < 1e-12) continue; const x = (c1 * b2 - c2 * b1) / D, y = (a1 * c2 - a2 * c1) / D; if (R0.every(q => q[0] * x + q[1] * y <= q[2] + 1e-7)) V.push([Math.abs(x) < 1e-9 ? 0 : x, Math.abs(y) < 1e-9 ? 0 : y]); }
  const z = V.map(v => c[0] * v[0] + c[1] * v[1]), k = idxMax(z); return {V, x: V[k], z: z[k]};
}
const poligono = V => { const m = [media(V.map(v => v[0])), media(V.map(v => v[1]))]; return V.slice().sort((a, b) => Math.atan2(a[1] - m[1], a[0] - m[0]) - Math.atan2(b[1] - m[1], b[0] - m[0])); };
const sombra = (c, A, b, i) => lp2(c, A, b.map((v, j) => j === i ? v + 1 : v)).z - lp2(c, A, b).z;
/* reglas: registros con atributos binarios q (quejas), m (contrato mensual), n (cliente nuevo) y clase y (baja) */
function clientes(n, seed) { const r = prng(seed); return Array.from({length: n}, () => { const q = +(r() < 0.35), m = +(r() < 0.5), w = +(r() < 0.4), p = 0.06 + 0.42 * q + 0.22 * m + 0.12 * w * m; return {q, m, n: w, y: +(r() < p), s: clamp(p + 0.12 * normal(r), 0.01, 0.99)}; }); }
const cumple = (o, cond) => Object.keys(cond).every(k => o[k] === cond[k]);
function medidas(D, cond) { const A = D.filter(o => cumple(o, cond)), AB = A.filter(o => o.y).length, pB = media(D.map(o => o.y)); return {n: D.length, nA: A.length, nAB: AB, nB: suma(D.map(o => o.y)), sop: AB / D.length, conf: A.length ? AB / A.length : null, lift: A.length && pB ? AB / A.length / pB : null}; }
const confR = (nAB, nA) => nAB / nA, liftR = (nAB, nA, nB, n) => (nAB / nA) / (nB / n);
/* motor: la primera regla que se cumple decide; si no hay ninguna, clase por defecto */
const dispara = (o, reglas, def) => { const i = reglas.findIndex(r => cumple(o, r.c)); return {i, y: i < 0 ? def : reglas[i].y}; };
const exactitud = (D, reglas, def) => media(D.map(o => dispara(o, reglas, def).y === o.y ? 1 : 0));
const entropia = (a, b) => { const n = a + b; return -[a, b].filter(x => x > 0).reduce((s, x) => s + x / n * Math.log2(x / n), 0); };
const ganancia = (a1, b1, a2, b2) => { const n1 = a1 + b1, n2 = a2 + b2, n = n1 + n2; return entropia(a1 + a2, b1 + b2) - n1 / n * entropia(a1, b1) - n2 / n * entropia(a2, b2); };
/* encadenamiento hacia delante: reglas [[premisas], conclusión] */
function encadena(hechos, reglas) { const H = new Set(hechos); let c = true; while (c) { c = false; reglas.forEach(([p, q]) => { if (!H.has(q) && p.every(x => H.has(x))) { H.add(q); c = true; } }); } return [...H].filter(x => !hechos.includes(x)); }
/* umbral: aviso si la puntuación es ≥ u */
function confusion(D, u) { const m = {vp: 0, fp: 0, fn: 0, vn: 0}; D.forEach(o => { m[o.s >= u ? (o.y ? 'vp' : 'fp') : (o.y ? 'fn' : 'vn')]++; }); return m; }
const umbralOpt = (cfp, cfn) => cfp / (cfp + cfn);
