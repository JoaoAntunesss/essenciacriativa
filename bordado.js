/* Bordado: preenche letras e formas com pontos de linha, um a um. Usado no site (nomes) e para fazer as imagens. */
const Bordado = (() => {
  const rng = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s), s = (s + Math.imul(s ^ (s >>> 7), 61 | s)) ^ s, ((s ^ (s >>> 14)) >>> 0) / 4294967296));
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const tom = (h, k) => { const c = hex(h); return `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))))).join(",")})`; };
  const traco = (cx, x1, y1, x2, y2) => { cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); };
  // um ponto: sombra, linha e brilho a meio (é o brilho que dá o relevo do ponto cheio)
  function ponto(cx, p) {
    const { x1, y1, x2, y2, w, cor, v } = p, dx = x2 - x1, dy = y2 - y1;
    cx.lineCap = "round";
    cx.strokeStyle = "rgba(12,16,10,.30)"; cx.lineWidth = w * 1.25; traco(cx, x1 + w * 0.35, y1 + w * 0.6, x2 + w * 0.35, y2 + w * 0.6);
    cx.strokeStyle = tom(cor, -0.24 + v); cx.lineWidth = w; traco(cx, x1, y1, x2, y2);
    cx.strokeStyle = tom(cor, 0.02 + v); cx.lineWidth = w * 0.86; traco(cx, x1 + dx * 0.12, y1 + dy * 0.12, x2 - dx * 0.12, y2 - dy * 0.12);
    cx.strokeStyle = tom(cor, 0.3 + v); cx.lineWidth = w * 0.42; traco(cx, x1 + dx * 0.3 - w * 0.12, y1 + dy * 0.3 - w * 0.18, x2 - dx * 0.34 - w * 0.12, y2 - dy * 0.34 - w * 0.18);
  }
  // percorre a mancha em linhas paralelas com o ângulo pedido e devolve os pontos
  function cheio(cv, ox, oy, esc, { ang = 1.1, w = 2.2, passo = 0.8, max = 34, cor, semente = 7 }) {
    const W = cv.width, H = cv.height, d = cv.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, W, H).data, r = rng(semente), out = [];
    const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, D = Math.hypot(W, H) / 2, s = (w * passo) / esc, st = 0.7;
    const dentro = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d[((y | 0) * W + (x | 0)) * 4 + 3] > 110;
    const mete = (bx, by, a, b) => { if ((b - a) * esc < w * 0.5) return; const j = () => (r() - 0.5) * w * 0.35 / esc;
      const c = Array.isArray(cor) ? cor[(r() * cor.length) | 0] : cor; a += j(); b += j();
      out.push({ x1: ox + (bx + ux * a) * esc, y1: oy + (by + uy * a) * esc, x2: ox + (bx + ux * b) * esc, y2: oy + (by + uy * b) * esc, w: w * (0.92 + r() * 0.16), cor: c, v: (r() - 0.5) * 0.13 }); };
    for (let n = -D; n < D; n += s) {
      const bx = W / 2 + nx * n, by = H / 2 + ny * n; let ini = null;
      for (let t = -D; t <= D; t += st) {
        const on = dentro(bx + ux * t, by + uy * t);
        if (on && ini === null) ini = t;
        if ((!on || t + st > D) && ini !== null) {
          const m = max / esc; let a = ini; const f = t - st;
          if (f - a > m * 1.35) { let b = a + m * (0.45 + r() * 0.55); while (f - b > m * 0.4) { mete(bx, by, a, b); a = b - 1 / esc; b = a + m * (0.8 + r() * 0.35); } }
          mete(bx, by, a, f); ini = null;
        }
      }
    }
    return out;
  }
  const LETRAS = { manuscrita: { f: '"Parisienne"', k: 1 }, classica: { f: '"Gilda Display"', k: 0.86 } };
  function nome(texto, { x, y, larg, alt, rot = 0, cor, letra = "manuscrita", w }) {
    if (!texto) return [];
    const L = LETRAS[letra] || LETRAS.manuscrita, q = 2, cv = document.createElement("canvas"); let cx = cv.getContext("2d", { willReadFrequently: true });
    let t = alt * L.k; const fonte = () => `400 ${t * q}px ${L.f}, Georgia, serif`;
    cx.font = fonte(); const m0 = cx.measureText(texto).width / q; if (m0 > larg) t *= larg / m0;
    cx.font = fonte(); const m = cx.measureText(texto), W = Math.ceil(m.width + t * q * 0.9), H = Math.ceil(t * q * 2);
    cv.width = W; cv.height = H; cx.font = fonte(); cx.textAlign = "center"; cx.textBaseline = "alphabetic"; cx.lineJoin = "round";
    cx.fillText(texto, W / 2, H * 0.62); cx.lineWidth = t * q * (letra === "classica" ? 0.018 : 0.03); cx.strokeText(texto, W / 2, H * 0.62);
    const lw = w || Math.max(1.05, Math.min(2.6, t * 0.021));
    const ps = cheio(cv, -W / (2 * q), -H * 0.45 / q, 1 / q, { ang: letra === "classica" ? 0.5 : 0.28, w: lw, passo: 0.8, max: t * 0.3, cor });
    const c = Math.cos(rot), s = Math.sin(rot);
    for (const p of ps) for (const k of ["1", "2"]) { const a = p["x" + k], b = p["y" + k]; p["x" + k] = x + a * c - b * s; p["y" + k] = y + a * s + b * c; }
    ps.sort((a, b) => ((a.x1 - b.x1) * c + (a.y1 - b.y1) * s)); return ps;
  }
  return { rng, tom, ponto, cheio, nome };
})();
