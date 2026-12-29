/* ══ Generadores de retos de la 8262. ══ */
const PLANTILLAS = {tipos: ['caso', 'enfoque', 'parte', 'deduce'], matriz: ['wald', 'hurwicz', 'laplace', 'savage'], arbol: ['espera', 'vepi', 'bayes', 'corte'], modelo: ['factible', 'optimo', 'holgura', 'sombra'],
  reglas: ['soporte', 'confianza', 'lift', 'interpreta'], motor: ['dispara', 'acierto', 'entropia', 'ganancia'], umbral: ['precision', 'recall', 'coste', 'optimo']};
const TEMA_PL = {tipos: _tm('A1', PLANTILLAS.tipos), matriz: _tm('B1', PLANTILLAS.matriz), arbol: _tm('B2', PLANTILLAS.arbol), modelo: _tm('B3', PLANTILLAS.modelo), reglas: _tm('C1', PLANTILLAS.reglas), motor: _tm('C2', PLANTILLAS.motor), umbral: _tm('C3', PLANTILLAS.umbral)};
const ABC = 'ABCDEFGH';
const matTxt = M => M.map((f, i) => `${ABC[i]} (${f.join('; ')})`).join(', ');
/* matriz 3×3 sin empates en los criterios */
function matReto(r) { for (;;) { const M = Array.from({length: 3}, () => Array.from({length: 3}, () => entre(r, -20, 60, 5))), un = v => new Set(v.map(x => x.toFixed(6))).size === 3; if (un(CRITERIO.wald(M)) && un(CRITERIO.savage(M)) && un(CRITERIO.laplace(M))) return M; } }
/* dos productos, dos recursos, con óptimo en el cruce y números limpios */
function lpReto(r) { for (;;) { const x = entre(r, 2, 8), y = entre(r, 2, 8), A = [[entre(r, 1, 3), entre(r, 1, 4)], [entre(r, 1, 4), entre(r, 1, 3)]], b = A.map(a => a[0] * x + a[1] * y), c = [entre(r, 10, 40, 5), entre(r, 10, 40, 5)]; if (A[0][0] * A[1][1] === A[0][1] * A[1][0]) continue; const s = lp2(c, A, b); if (Math.abs(s.x[0] - x) + Math.abs(s.x[1] - y) > 1e-6) continue; const p = [0, 1].map(i => sombra(c, A, b, i)), D = A[0][0] * A[1][1] - A[0][1] * A[1][0], ex = [(c[0] * A[1][1] - c[1] * A[1][0]) / D, (c[1] * A[0][0] - c[0] * A[0][1]) / D]; if (p.every((v, i) => v > 0.2 && Math.abs(v - ex[i]) < 1e-6)) return {c, A, b, x, y, z: s.z, p}; } }
const lpA = q => [q.c[0], q.c[1], q.A[0][0], q.A[0][1], q.b[0], q.A[1][0], q.A[1][1], q.b[1]];
const GEN = {
  tipos: {
    pre: r => { const O = LABS.tipos.op; return {tipo: 'om', ...om(r, O.modelos, [O.datos, O.documentos, O.comunicacion]), a: [entre(r, 8, 40)], clave: [O.modelos], data: {}}; },
    caso: r => { const k = elige(r, Object.keys(LABS.tipos.casos)), t = k.replace(/\d/, ''), O = LABS.tipos.op, T = ['modelos', 'datos', 'documentos', 'conocimiento', 'comunicacion']; return {tipo: 'om', ...om(r, O[t], eligeN(r, T.filter(x => x !== t), 3).map(x => O[x])), a: [LABS.tipos.casos[k]], solA: [O[t], LABS.tipos.porque[t]], clave: [O[t]], data: {k}}; },
    enfoque: r => { const k = elige(r, Object.keys(LABS.tipos.casos).filter(x => /^(modelos|datos)/.test(x))), t = k.replace(/\d/, ''); return {tipo: 'vf', ok: t === 'datos', a: [LABS.tipos.casos[k]], solA: [LABS.tipos.porque[t]], data: {k}}; },
    parte: r => { const K = Object.keys(LABS.tipos.partes), k = elige(r, K), P = LABS.tipos.partes; return {tipo: 'om', ...om(r, P[k].n, eligeN(r, K.filter(x => x !== k), 3).map(x => P[x].n)), a: [P[k].f], solA: [P[k].n], clave: [P[k].n], data: {k}}; },
    deduce: r => { const L0 = mezcla('ABCDEFGH'.split(''), r), hechos = L0.slice(0, 2).sort(), R0 = [[[L0[0]], L0[2]], [[L0[1], L0[2]], L0[3]], [[L0[r() < 0.5 ? 3 : 6]], L0[4]], [[L0[4], L0[r() < 0.5 ? 0 : 7]], L0[5]]], reglas = mezcla(R0, r), d = encadena(hechos, reglas); return {tipo: 'num', ok: d.length, tolAbs: 0.01, a: [hechos.join(', '), reglas.map(([p, q]) => p.slice().sort().join(' ∧ ') + ' → ' + q).join('; ')], solA: [d.join(', '), d.length], data: {hechos, reglas}}; }
  },
  matriz: {
    pre: r => { const O = LABS.matriz.op; return {tipo: 'om', ...om(r, O.wald, [O.maximax, O.laplace, O.savage]), a: [entre(r, 3, 6)], clave: [O.wald], data: {}}; },
    wald: r => { const M = matReto(r), v = CRITERIO.wald(M), k = idxMax(v); return {tipo: 'om', ...om(r, ABC[k], [0, 1, 2].filter(i => i !== k).map(i => ABC[i])), a: [matTxt(M)], solA: [lst(v), ABC[k], v[k]], data: {M}}; },
    hurwicz: r => { const M = matReto(r), al = elige(r, [0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), i = entre(r, 0, 2), x = CRITERIO.hurwicz(M, al)[i]; return {tipo: 'num', ok: x, tolAbs: 0.05, a: [M[i].join('; '), num2(al)], solA: [num2(al), Math.max(...M[i]), num2(R2(1 - al)), `(${Math.min(...M[i])})`, num2(R2(x))], numeros: [x], data: {M, al, i}}; },
    laplace: r => { const M = matReto(r), v = CRITERIO.laplace(M), k = idxMax(v); return {tipo: 'num', ok: v[k], tolAbs: 0.06, a: [matTxt(M)], solA: [lst(v, 2), ABC[k], fx(v[k], 2)], numeros: [v[k]], data: {M}}; },
    savage: r => { const M = matReto(r), v = CRITERIO.savage(M), k = idxMin(v); return {tipo: 'om', ...om(r, ABC[k], [0, 1, 2].filter(i => i !== k).map(i => ABC[i])), a: [matTxt(M)], solA: [matTxt(arrepent(M)), lst(v), ABC[k]], data: {M}}; }
  },
  arbol: {
    pre: r => { const O = LABS.arbol.op; return {tipo: 'om', ...om(r, O.cero, [O.precio, O.perfecta, O.neg]), a: [entre(r, 100, 900, 100)], clave: [O.cero], data: {}}; },
    espera: r => { const g = entre(r, 100, 500, 20), d = entre(r, 50, 300, 10), p = entre(r, 20, 80, 5) / 100, x = p * g - (1 - p) * d; return {tipo: 'num', ok: x, tolAbs: 0.1, a: [g, d, num2(p)], solA: [num2(p), g, num2(R2(1 - p)), d, num2(R2(x))], numeros: [x], data: {g, d, p}}; },
    vepi: r => { const g = entre(r, 100, 500, 20), d = entre(r, 50, 300, 10), p = entre(r, 20, 80, 5) / 100, q = valorInfo(p, g, d, 1, 1); return {tipo: 'num', ok: q.vepi, tolAbs: 0.1, a: [g, d, num2(p)], solA: [num2(R2(q.perf)), num2(R2(q.sin)), num2(R2(q.vepi))], numeros: [q.vepi], data: {g, d, p}}; },
    bayes: r => { const p = entre(r, 10, 60, 5) / 100, s = entre(r, 70, 95, 5) / 100, e = entre(r, 60, 95, 5) / 100, x = 100 * valorInfo(p, 1, 1, s, e).post; return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [num2(p), num2(s), num2(R2(1 - e))], solA: [num2(s), num2(p), num2(R2(1 - e)), num2(R2(1 - p)), fx(x, 1)], numeros: [x], data: {p, s, e}}; },
    corte: r => { const g = entre(r, 100, 500, 20), d = entre(r, 50, 300, 10), x = 100 * d / (g + d); return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [g, d], solA: [d, g, fx(x, 1)], numeros: [x], data: {g, d}}; }
  },
  modelo: {
    pre: r => { const O = LABS.modelo.op, h = entre(r, 5, 30); return {tipo: 'om', ...om(r, O.igual, [O.sube, O.baja]), a: [h], solA: [h], clave: [O.igual], data: {h}}; },
    factible: r => { const q = lpReto(r), si = r() < 0.5; let x, y, u; do { x = entre(r, 1, 10); y = entre(r, 1, 10); u = q.A.map(a => a[0] * x + a[1] * y); } while ((u[0] <= q.b[0] && u[1] <= q.b[1]) !== si); return {tipo: 'vf', ok: si, a: [...lpA(q).slice(2), x, y], solA: [u[0], q.b[0], u[1], q.b[1], si ? LABS.modelo.op.si : LABS.modelo.op.no], data: {q, x, y}}; },
    optimo: r => { const q = lpReto(r); return {tipo: 'num', ok: q.z, tolAbs: 0.1, a: lpA(q), solA: [q.x, q.y, q.z], numeros: [q.z], data: q}; },
    holgura: r => { const q = lpReto(r), x = Math.max(0, q.x - entre(r, 0, 2)), y = Math.max(0, q.y - entre(r, 1, 2)), u = q.A[0][0] * x + q.A[0][1] * y; return {tipo: 'num', ok: q.b[0] - u, tolAbs: 0.01, a: [q.A[0][0], q.A[0][1], q.b[0], x, y], solA: [u, q.b[0], q.b[0] - u], numeros: [q.b[0] - u], data: {q, x, y}}; },
    sombra: r => { const z = entre(r, 200, 900, 10), k = elige(r, [2, 4, 5, 10]), p = entre(r, 1, 12) / 2, z2 = z + k * p; return {tipo: 'num', ok: p, tolAbs: 0.01, a: [z, k, num2(z2)], solA: [num2(z2), z, k, num2(p)], numeros: [p], data: {z, k, p}}; }
  },
  reglas: {
    pre: r => { const O = LABS.reglas.op, n = entre(r, 40, 200, 20); return {tipo: 'om', ...om(r, O.nosube, [O.sube, O.conf1, O.igual]), a: [n], clave: [O.nosube], data: {n}}; },
    soporte: r => { const n = entre(r, 100, 500, 50), nA = entre(r, 30, 80, 5), nAB = entre(r, 10, nA - 5), x = 100 * nAB / n; return {tipo: 'num', ok: x, tolAbs: 0.11, unidad: '%', a: [n, nA, nAB], solA: [nAB, n, fx(x, 1)], numeros: [x], data: {n, nA, nAB}}; },
    confianza: r => { const n = entre(r, 100, 500, 50), nA = entre(r, 30, 80, 5), nAB = entre(r, 10, nA - 5), x = 100 * confR(nAB, nA); return {tipo: 'num', ok: x, tolAbs: 0.11, unidad: '%', a: [n, nA, nAB], solA: [nAB, nA, fx(x, 1)], numeros: [x], data: {n, nA, nAB}}; },
    lift: r => { const n = elige(r, [100, 200, 400]), nA = n * elige(r, [0.2, 0.25, 0.4]), nB = n * elige(r, [0.2, 0.3, 0.4]), nAB = Math.round(Math.min(nA, nB) * elige(r, [0.3, 0.5, 0.6, 0.8])), x = liftR(nAB, nA, nB, n); return {tipo: 'num', ok: x, tolAbs: 0.02, a: [n, nA, nB, nAB], solA: [fx(nAB / nA, 3), fx(nB / n, 3), fx(x, 2)], numeros: [x], data: {n, nA, nB, nAB}}; },
    interpreta: r => { const O = LABS.reglas.op, k = entre(r, 0, 2), l = [entre(r, 12, 30) / 10, 1, entre(r, 3, 8) / 10][k], B = [O.mas, O.indep, O.menos]; return {tipo: 'om', ...om(r, B[k], B.filter((_b, i) => i !== k)), a: [num2(l), entre(r, 10, 60)], solA: [num2(l), B[k]], clave: [B[k]], data: {l, k}}; }
  },
  motor: {
    pre: r => { const O = LABS.motor.op; return {tipo: 'om', ...om(r, O.orden, [O.nada, O.todas, O.error]), a: [entre(r, 2, 6)], clave: [O.orden], data: {}}; },
    dispara: r => { const T = LABS.motor, K = ['q', 'm', 'n']; let o, reg, d; const c1 = elige(r, K); const c2 = elige(r, K.filter(k => k !== c1)); reg = [{c: {[c1]: entre(r, 0, 1)}, y: entre(r, 0, 1)}, {c: {[c2]: entre(r, 0, 1)}, y: entre(r, 0, 1)}]; const def = entre(r, 0, 1); o = {q: entre(r, 0, 1), m: entre(r, 0, 1), n: entre(r, 0, 1)}; d = dispara(o, reg, def); const cual = [T.op.r1, T.op.r2, T.op.def][d.i < 0 ? 2 : d.i], cs = ({c}) => { const k = Object.keys(c)[0]; return T.cond[k + c[k]]; };
      return {tipo: 'vf', ok: d.y === 1, a: [cs(reg[0]), T.cla[reg[0].y], cs(reg[1]), T.cla[reg[1].y], T.cla[def], T.cond['q' + o.q], T.cond['m' + o.m], T.cond['n' + o.n]], solA: [cual, T.cla[d.y]], data: {o, reg, def}}; },
    acierto: r => { const n = entre(r, 40, 200, 20), a1 = entre(r, 8, 15), f1 = entre(r, 1, 6), a2 = entre(r, 4, 10), f2 = entre(r, 1, 6), resto = n - a1 - f1 - a2 - f2, fd = entre(r, 1, Math.min(9, resto - 1)), ad = resto - fd, x = 100 * (a1 + a2 + ad) / n; return {tipo: 'num', ok: x, tolAbs: 0.11, unidad: '%', a: [n, a1 + f1, a1, a2 + f2, a2, resto, ad], solA: [a1, a2, ad, n, fx(x, 1)], numeros: [x], data: {n, a1, a2, ad}}; },
    entropia: r => { const a = entre(r, 1, 12), b = entre(r, 1, 12), x = entropia(a, b); return {tipo: 'num', ok: x, tolAbs: 0.011, a: [a, b], solA: [`${a}/${a + b}`, `${b}/${a + b}`, fx(x, 3)], numeros: [x], data: {a, b}}; },
    ganancia: r => { const v = [entre(r, 4, 10), entre(r, 0, 4), entre(r, 0, 4), entre(r, 4, 10)], [a1, b1, a2, b2] = v, n1 = a1 + b1, n2 = a2 + b2, x = ganancia(...v); return {tipo: 'num', ok: x, tolAbs: 0.012, a: v, solA: [fx(entropia(a1 + a2, b1 + b2), 3), `${n1}/${n1 + n2}`, fx(entropia(a1, b1), 3), `${n2}/${n1 + n2}`, fx(entropia(a2, b2), 3), fx(x, 3)], numeros: [x], data: {v}}; }
  },
  umbral: {
    pre: r => { const O = LABS.umbral.op, u = entre(r, 5, 8) / 10; return {tipo: 'om', ...om(r, O.nobaja, [O.baja, O.igual, O.prec]), a: [num2(u), num2(R2(u - 0.2))], clave: [O.nobaja], data: {u}}; },
    precision: r => { const vp = entre(r, 10, 60), fp = entre(r, 3, 40), fn = entre(r, 3, 30), x = 100 * vp / (vp + fp); return {tipo: 'num', ok: x, tolAbs: 0.11, unidad: '%', a: [vp, fp, fn], solA: [vp, fp, fx(x, 1)], numeros: [x], data: {vp, fp, fn}}; },
    recall: r => { const vp = entre(r, 10, 60), fp = entre(r, 3, 40), fn = entre(r, 3, 30), x = 100 * vp / (vp + fn); return {tipo: 'num', ok: x, tolAbs: 0.11, unidad: '%', a: [vp, fp, fn], solA: [vp, fn, fx(x, 1)], numeros: [x], data: {vp, fp, fn}}; },
    coste: r => { const fp = entre(r, 3, 40), fn = entre(r, 3, 30), a = entre(r, 5, 20, 5), b = entre(r, 40, 200, 20), x = fp * a + fn * b; return {tipo: 'num', ok: x, tolAbs: 0.01, unidad: '€', a: [fp, a, fn, b], solA: [fp, a, fn, b, x], numeros: [x], data: {fp, a, fn, b}}; },
    optimo: r => { const a = entre(r, 5, 40, 5), b = entre(r, 50, 200, 10), x = umbralOpt(a, b); return {tipo: 'num', ok: x, tolAbs: 0.006, a: [a, b], solA: [a, b, fx(x, 3)], numeros: [x], data: {a, b}}; }
  }
};
