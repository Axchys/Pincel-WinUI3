/* © 2026 Gustavo Bitencourt (Axchys). Licença Pincel de Uso Pessoal e Não Comercial.
   Animação da página 404, derivada de ANIMAÇÃO_PRINCIPAL.html: o mesmo pincel, a mesma montagem,
   as mesmas cerdas flexíveis, a mesma pincelada, gota, coroa, cristas e respingos.
   Mudou apenas o caminho (o pincel pinta o 0 e bate no chão) e a cena (a poça no lugar do balde). */
'use strict';
(() => {
  // ---------- easings ----------
  const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const spring = (p, freq = 1.15, damp = 6.2) => {
    if (p <= 0) return 0; if (p >= 1) return 1;
    const v = 1 - Math.exp(-damp * p) * Math.cos(2 * Math.PI * freq * p);
    const end = 1 - Math.exp(-damp) * Math.cos(2 * Math.PI * freq);
    return v + (1 - end) * p;
  };
  const springSoft = p => spring(p, 0.9, 7.5);
  const springWobble = p => spring(p, 1.1, 6.4);   // assenta firme, com um leve balanço
  const outCubic = p => 1 - Math.pow(1 - p, 3);
  const inOutSine = p => -(Math.cos(Math.PI * p) - 1) / 2;
  const inBack = p => { const c = 1.4; return (c + 1) * p * p * p - c * p * p; };
  const inCubic = p => p * p * p;
  const inOutCubic = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const outExpo = p => p >= 1 ? 1 : 1 - Math.pow(2, -10 * p);

  function track(t, keys) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, v1, e] = keys[i];
      if (t <= t1) {
        const [t0, v0] = keys[i - 1];
        const p = clamp01((t - t0) / (t1 - t0));
        return v0 + (v1 - v0) * (e || (x => x))(p);
      }
    }
    return keys[keys.length - 1][1];
  }

  // getElementById com cache: a cena busca dezenas de elementos por quadro
  const _els = new Map();
  const $ = id => { let e = _els.get(id); if (!e) { e = document.getElementById(id); _els.set(id, e); } return e; };
  const elBrush = $("brush"),
        elCerdasP = $("cerdasP"), elTrasP = $("trasP"), elVirola = $("virolaShape"),
        elGCabo = $("gCabo"), elGTras = $("gTras"), elGCerdas = $("gCerdas"),
        elLuz = $("luzLayer"), elSheen = $("sheen"), elTrail = $("trail");


  // ---------- linha do tempo da 404 (segundos) ----------
  // 0) uma gota cai do alto e forma a poça   1) o pincel se monta saindo da poça
  // 2) pinta o 0 de uma ponta à outra        3) agacha, pula, vem para a frente e bate no chão
  // 4) o pincel se desfaz de volta em poça, com coroa, cristas e respingos
  const S = 74;                                  // tamanho do quadradinho inicial
  const TA = 1.1;                                // o pincel começa a se montar
  const TOUCH = TA + 1.75, IN1 = TOUCH + 2.7;    // começa e termina a pincelada
  const TJ = IN1 + 0.4, HIT = TJ + 0.75;         // agacha e pula / bate no chão
  const OUT0 = 5.15, LOOP = HIT + 3.2;           // OUT0: instante da desmontagem (como na principal)
  const GY = 491, PX = 256, PUD = 495;           // chão, centro e linha da poça
  const BS = 0.8;                                // tamanho do pincel em relação à animação principal
  const RAD = Math.PI / 180;
  const ease = x => .5 - .5*Math.cos(Math.PI*clamp01(x));
  const E = (t, a, b) => ease((t - a) / (b - a)), P = (t, a, b) => clamp01((t - a) / (b - a));
  const mix = (a, b, v) => a + (b - a) * v;
  const fx = n => Math.round(n * 10) / 10;

  // ---------- o 0: um anel com a espessura da haste do DM Sans ----------
  const CXr = 256, CYr = 171.4, RXr = 203.6, RYr = 246.4, Kc = 0.58, WR = 114.3;
  const elTrack = $("track");
  elTrack.setAttribute("d", `M${CXr} ${CYr + RYr}C${CXr - Kc * RXr} ${CYr + RYr} ${CXr - RXr} ${CYr + Kc * RYr} ${CXr - RXr} ${CYr}C${CXr - RXr} ${CYr - Kc * RYr} ${CXr - Kc * RXr} ${CYr - RYr} ${CXr} ${CYr - RYr}C${CXr + Kc * RXr} ${CYr - RYr} ${CXr + RXr} ${CYr - Kc * RYr} ${CXr + RXr} ${CYr}C${CXr + RXr} ${CYr + Kc * RYr} ${CXr + Kc * RXr} ${CYr + RYr} ${CXr} ${CYr + RYr}Z`);
  // pontos do anel calculados direto das Béziers (getPointAtLength achata a curva e deixa a borda facetada)
  const RING = (() => {
    const c = (a, b, c1, d) => [a, b, c1, d], X = (a, b) => [CXr + a, CYr + b];
    const segs = [
      c(X(0, RYr), X(-Kc * RXr, RYr), X(-RXr, Kc * RYr), X(-RXr, 0)), c(X(-RXr, 0), X(-RXr, -Kc * RYr), X(-Kc * RXr, -RYr), X(0, -RYr)),
      c(X(0, -RYr), X(Kc * RXr, -RYr), X(RXr, -Kc * RYr), X(RXr, 0)), c(X(RXr, 0), X(RXr, Kc * RYr), X(Kc * RXr, RYr), X(0, RYr))];
    const N = 500, pts = []; let len = 0, px = 0, py = 0;
    segs.forEach(([p0, p1, p2, p3], si) => {
      for (let i = si ? 1 : 0; i <= N; i++) {
        const u = i / N, v = 1 - u;
        const x = v*v*v*p0[0] + 3*v*v*u*p1[0] + 3*v*u*u*p2[0] + u*u*u*p3[0], y = v*v*v*p0[1] + 3*v*v*u*p1[1] + 3*v*u*u*p2[1] + u*u*u*p3[1];
        const dx = 3*v*v*(p1[0]-p0[0]) + 6*v*u*(p2[0]-p1[0]) + 3*u*u*(p3[0]-p2[0]), dy = 3*v*v*(p1[1]-p0[1]) + 6*v*u*(p2[1]-p1[1]) + 3*u*u*(p3[1]-p2[1]);
        if (pts.length) len += Math.hypot(x - px, y - py);
        const l = Math.hypot(dx, dy) || 1; pts.push({ s: len, x, y, tx: dx / l, ty: dy / l }); px = x; py = y;
      }
    });
    return { pts, len };
  })();
  const RLEN = RING.len, OVER = 360, RLEN2 = RLEN + OVER, TIPW = 300;   // OVER: a pincelada passa do começo e fecha o 0
  const ringAt = s => {
    s = ((s % RLEN) + RLEN) % RLEN;
    const pts = RING.pts; let lo = 0, hi = pts.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m].s <= s) lo = m; else hi = m; }
    const a = pts[lo], b = pts[hi], f = b.s > a.s ? (s - a.s) / (b.s - a.s) : 0;
    const tx = mix(a.tx, b.tx, f), ty = mix(a.ty, b.ty, f), l = Math.hypot(tx, ty) || 1;
    return { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f), tx: tx / l, ty: ty / l };
  };
  const ringPt = s => ringAt(s), ringTan = s => { const r = ringAt(s); return { x: r.tx, y: r.ty }; };
  const RP0 = ringPt(0), A_END = ringPt(RLEN2), A_TAN = ringTan(RLEN2), ROT_END = 24 * A_TAN.x;

  // ---------- pose da ponta do pincel (a ponta é o pivô, como na principal) ----------
  // centro do pincel (256,256) -> ponta (196,470): deslocamento (-60, 214)
  const centerToTip = (cx, cy, rot, sx, sy) => { const r = rot * RAD, vx = -60 * sx * BS, vy = 214 * sy * BS; return { x: cx + vx * Math.cos(r) - vy * Math.sin(r), y: cy + vx * Math.sin(r) + vy * Math.cos(r) }; };
  const tipToCenter = (tx, ty, rot, sx, sy) => { const r = rot * RAD, vx = -60 * sx * BS, vy = 214 * sy * BS; return { x: tx - (vx * Math.cos(r) - vy * Math.sin(r)), y: ty - (vx * Math.sin(r) + vy * Math.cos(r)) }; };
  const JUMP = { sxk: [[0, 1.2], [.18, .9], [.5, 1], [.9, 1], [1, .92]], syk: [[0, .78], [.18, 1.14], [.5, 1], [.9, 1.05], [1, 1.12]] };
  const FIN_S = 1.2, FIN_TIP = { x: PX, y: GY - 14 };       // vem para a frente: chega maior
  const SX1 = JUMP.sxk[JUMP.sxk.length - 1][1] * FIN_S, SY1 = JUMP.syk[JUMP.syk.length - 1][1] * FIN_S;
  function jumpPose(u) {
    const sc = mix(1, FIN_S, ease(u)), sx = track(u, JUMP.sxk) * sc, sy = track(u, JUMP.syk) * sc;
    const c0 = tipToCenter(A_END.x, A_END.y, -6, 1.2, .78), cF = tipToCenter(FIN_TIP.x, FIN_TIP.y, 0, SX1, SY1);
    const apex = Math.min(c0.y, cF.y) - 250, up = .42;
    const cx = mix(c0.x, cF.x, ease(u));
    const cy = u < up ? mix(c0.y, apex, Math.sin(Math.PI / 2 * u / up)) : mix(apex, cF.y, Math.pow((u - up) / (1 - up), 2.2));
    const rot = u < up ? mix(-6, -22, Math.sin(Math.PI / 2 * u / up)) : -22 * (1 - ease((u - up) / (1 - up)));
    const tip = centerToTip(cx, cy, rot, sx, sy);
    return { x: tip.x, y: tip.y, rot, sx, sy };
  }
  function tipPose(t) {
    const ta = t - TA;
    if (t < TOUCH) {
      // sai da poça (sobe, mergulha de novo, assenta) e pula até o começo do 0
      if (ta < 1.18) return { x: PX, y: track(ta, [[0, 700], [.22, 700], [.62, 429, outCubic], [.78, 476, inOutSine], [.94, 454, inOutSine], [1.18, 504, inOutSine]]), rot: 0, sx: 1, sy: 1 };
      const p = P(ta, 1.18, 1.72);
      return { x: PX, y: mix(504, RP0.y, spring(p, .95, 6.5)), rot: -22 * springWobble(p), sx: 1, sy: 1 };
    }
    if (t < IN1) {
      const s = RLEN2 * inOutSine(P(t, TOUCH, IN1)), p = ringPt(s), tn = ringTan(s);
      return { x: p.x, y: p.y, rot: 24 * tn.x, sx: 1, sy: 1 };
    }
    if (t < TJ) { const v = ease((t - IN1) / (TJ - IN1)); return { x: A_END.x, y: A_END.y + 6 * v, rot: mix(ROT_END, -6, v), sx: 1 + .2 * v, sy: 1 - .22 * v }; }
    if (t < HIT) return jumpPose((t - TJ) / (HIT - TJ));
    const k = t - HIT, imp = Math.exp(-k * 10), sink = 170 * E(k, .16, .62);   // impacto e afunda na poça
    return { x: FIN_TIP.x, y: FIN_TIP.y + sink, rot: 0, sx: SX1 * (1 + .12 * imp), sy: SY1 * (1 - .32 * imp) };
  }
  function pose(t) {
    const q = tipPose(t);
    return { dx: q.x - 196, dy: q.y - 470, rot: q.rot, sc: q.sx * BS, sy: q.sy * BS };
  }
  // virola: retângulo com cantos animados (nasce como quadradinho arredondado)
  const VX = 256, VY = 232;
  function virolaPath(w, h, rt, rb) {
    if (w < 0.5 || h < 0.5) return "M0 0Z";
    rt = Math.min(rt, w / 2, h / 2);
    rb = Math.max(0, Math.min(rb, w / 2, h - rt));
    const x0 = VX - w / 2, x1 = VX + w / 2, y0 = VY - h / 2, y1 = VY + h / 2, k = 0.5523;
    return `M${x0 + rt} ${y0}H${x1 - rt}` +
      `C${x1 - rt + rt * k} ${y0} ${x1} ${y0 + rt - rt * k} ${x1} ${y0 + rt}V${y1 - rb}` +
      (rb > 0 ? `C${x1} ${y1 - rb + rb * k} ${x1 - rb + rb * k} ${y1} ${x1 - rb} ${y1}` : "") +
      `H${x0 + rb}` +
      (rb > 0 ? `C${x0 + rb - rb * k} ${y1} ${x0} ${y1 - rb + rb * k} ${x0} ${y1 - rb}` : "") +
      `V${y0 + rt}C${x0} ${y0 + rt - rt * k} ${x0 + rt - rt * k} ${y0} ${x0 + rt} ${y0}Z`;
  }

  // montagem e desmontagem das peças (dentro do pincel)
  function assemble(t) {
    const w = track(t, [[0.05, 0], [0.42, S, spring], [0.50, S], [1.10, 352, spring],
                        [OUT0 + 0.22, 352], [OUT0 + 0.52, S, inCubic], [OUT0 + 0.72, 0, inBack]]);
    const h = track(t, [[0.05, 0], [0.42, S, spring], [0.44, S], [0.98, 112, spring],
                        [OUT0 + 0.22, 112], [OUT0 + 0.50, S, inCubic], [OUT0 + 0.72, 0, inBack]]);
    const rt = track(t, [[0.44, 22], [1.05, 60, outCubic], [OUT0 + 0.25, 60], [OUT0 + 0.5, 22, inCubic]]);
    const rb = track(t, [[0.44, 22], [0.92, 0, outCubic], [OUT0 + 0.25, 0], [OUT0 + 0.5, 22, inCubic]]);
    elVirola.setAttribute("d", virolaPath(w, h, rt, rb));

    const cy = track(t, [[0.62, 240], [1.25, 0, outExpo], [OUT0 - 0.04, 0], [OUT0 + 0.22, 240, inCubic]]);
    elGCabo.setAttribute("transform", `translate(0 ${cy.toFixed(2)})`);
    elGCabo.style.visibility = (t >= 0.62 && t <= OUT0 + 0.22) ? "visible" : "hidden";

    const sy = track(t, [[0.74, 0], [1.44, 1, spring], [OUT0, 1], [OUT0 + 0.26, 0, inBack]]);
    const sx = track(t, [[0.74, 0.86], [1.44, 1, springSoft], [OUT0, 1], [OUT0 + 0.26, 0.9, inCubic]]);
    elGCerdas.setAttribute("transform",
      `translate(256 287) scale(${sx.toFixed(4)} ${Math.max(0, sy).toFixed(4)}) translate(-256 -287)`);

    const ty = track(t, [[0.90, -200], [1.56, 0, spring], [OUT0 - 0.02, 0], [OUT0 + 0.22, -200, inBack]]);
    const tx = track(t, [[0.90, -36], [1.56, 0, springSoft], [OUT0 - 0.02, 0], [OUT0 + 0.22, -30, inCubic]]);
    elGTras.setAttribute("transform", `translate(${tx.toFixed(2)} ${ty.toFixed(2)})`);
    elGTras.style.visibility = (t >= 0.90 && t <= OUT0 + 0.22) ? "visible" : "hidden";
  }
  // ponta das cerdas (no desenho original) — é ela que "pinta" o rastro e serve de pivô
  const TIP = new DOMPoint(196, 470);
  const poseMatrix = q => new DOMMatrix()
    .translate(TIP.x + q.dx, TIP.y + q.dy).rotate(q.rot).scale(q.sc, q.sy).translate(-TIP.x, -TIP.y);


  // ---------- pincel flexível ----------
  // Contornos das cerdas em cúbicas absolutas (as retas viram cúbicas) para poderem curvar.
  const third = (a, b) => [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3,
                           a[0] + 2 * (b[0] - a[0]) / 3, a[1] + 2 * (b[1] - a[1]) / 3, b[0], b[1]];
  function shape(start, segs) {
    let cur = start; const out = [];
    for (const g of segs) {
      if (g[0] === "L") { out.push(third(cur, [g[1], g[2]])); cur = [g[1], g[2]]; }
      else { out.push(g.slice(1)); cur = [g[5], g[6]]; }
    }
    return { start, out };
  }
  const CERDAS = shape([80, 287], [["L", 432, 287], ["C", 432, 324, 404, 350, 368, 350], ["L", 346, 350],
    ["C", 314, 350, 288, 376, 288, 408], ["L", 288, 412], ["C", 288, 456, 252, 492, 208, 492], ["L", 164, 492],
    ["C", 118, 492, 80, 454, 80, 408], ["L", 80, 348], ["L", 80, 287]]);
  const TRAS = shape([238, 287], [["L", 432, 287], ["L", 432, 356], ["C", 432, 396, 400, 428, 360, 428],
    ["L", 238, 428], ["L", 238, 360], ["L", 238, 287]]);

  // curva as cerdas: nada na virola (y=287), cada vez mais até a ponta (y=492)
  function bendD(sh, bend, spread, press) {
    const f = (x, y) => {
      const u = Math.max(0, (y - 287) / 205);
      return `${(x + bend * u * u + spread * (x - 196) * u).toFixed(1)} ${(y - 0.0011 * bend * bend * u * u - press * u).toFixed(1)}`;
    };
    let d = "M" + f(sh.start[0], sh.start[1]);
    for (const c of sh.out) d += "C" + f(c[0], c[1]) + " " + f(c[2], c[3]) + " " + f(c[4], c[5]);
    return d + "Z";
  }

  // Física simples, calculada uma vez: as cerdas são arrastadas pelo movimento da virola e
  // balançam um pouco quando ele para. Cabo e virola continuam rígidos.
  const SIM_DT = 1 / 240, BASE = new DOMPoint(256, 300);
  let SIM = null;
  function buildSim() {
    const n = Math.ceil(LOOP / SIM_DT) + 2, bend = new Float32Array(n);
    const wB = 2 * Math.PI * 2.3, zB = 0.34, h = 1 / 240;
    let b = 0, bv = 0;
    const at = t => { const q = pose(t); return { p: BASE.matrixTransform(poseMatrix(q)), q }; };
    for (let i = 0; i < n; i++) {
      const t = i * SIM_DT, A = at(t - h), B = at(t + h);
      const vx = (B.p.x - A.p.x) / (2 * h), vy = (B.p.y - A.p.y) / (2 * h);
      const r = -(A.q.rot + B.q.rot) / 2 * Math.PI / 180, s = (A.q.sc + B.q.sc) / 2;
      const lvx = (vx * Math.cos(r) - vy * Math.sin(r)) / s;     // velocidade no "chão" do pincel
      const tb = clamp(-lvx * 0.05, -64, 64);
      bv += (wB * wB * (tb - b) - 2 * zB * wB * bv) * SIM_DT; b += bv * SIM_DT;
      bend[i] = b;
    }
    SIM = { bend };
  }
  const simAt = (arr, t) => {
    const x = clamp(t, 0, LOOP) / SIM_DT, i = Math.floor(x), f = x - i;
    return arr[i] * (1 - f) + arr[Math.min(arr.length - 1, i + 1)] * f;
  };


  function paint(t) {
    const q = pose(t);
    const m = poseMatrix(q);
    elBrush.setAttribute("transform", m.toString());
    assemble(t < HIT + 0.1 ? Math.min(t - TA, 1.56) : OUT0 + (t - HIT - 0.1) * 1.4);

    // Encostada: as cerdas amassam contra a "tela" e voltam
    const k = t - HIT;
    const sq = track(t - TA, [[1.0, 0], [1.18, 0.75, outCubic], [1.55, 0, spring]])      // mergulha na poça
             + track(t, [[TOUCH, 0], [TOUCH + 0.16, 0.8, outCubic], [TOUCH + 0.68, 0, spring]]);   // encosta no 0
    const hit = 79 * (E(k, 0, 0.085) - E(k, 0.19, 0.44));                              // bate no chão

    // Cerdas flexíveis: curvam com o arrasto, abrem na encostada e balançam até parar
    if (!SIM) buildSim();
    const bend = simAt(SIM.bend, t), spread = 0.14 * sq + hit * 0.004, press = 24 * sq + hit;
    const dC = bendD(CERDAS, bend, spread, press);
    elCerdasP.setAttribute("d", dC); elLuz.setAttribute("d", dC);
    elTrasP.setAttribute("d", bendD(TRAS, bend * 0.9, spread, press));

    // Rastro de tinta: amostra o caminho da ponta nos últimos instantes
    drawStroke(t);

    // Luz quente e reflexo
    elLuz.setAttribute("opacity", track(t, [[TOUCH - 0.1, 0], [TOUCH + 0.6, 1, inOutSine], [HIT - 0.3, 1], [HIT + 0.2, 0]]).toFixed(3));
    const sweep = (t0, dur) => {
      const p = (t - t0) / dur;
      if (p < 0 || p > 1) return null;
      return { x: -140 + 800 * inOutSine(p), o: Math.sin(Math.PI * p) };
    };
    const s = sweep(TA + 1.3, 0.95) || sweep(TJ - 0.1, 0.9);
    if (s) {
      elSheen.setAttribute("opacity", (0.75 * s.o).toFixed(3));
      elSheen.setAttribute("transform", `translate(${s.x.toFixed(1)} 0) skewX(-18)`);
    } else elSheen.setAttribute("opacity", "0");
  }

  // Pincelada: a ponta percorre o anel do 0. A faixa nasce fina e arredondada e engorda até a espessura
  // da haste, com leve variação de mão (a mesma ideia da pincelada da animação principal).
  const wid = s => WR / 2 * (0.15 + 0.85 * ease(s / TIPW));
  const STEPS = 4, NT = Math.ceil(RLEN2 / STEPS), TB = [];
  for (let i = 0; i <= NT; i++) { const s = Math.min(i * STEPS, RLEN2), p = ringPt(s), tg = ringTan(s); TB.push({ s, x: p.x, y: p.y, nx: -tg.y, ny: tg.x, w: wid(s) }); }
  function drawStroke(t) {
    const head = RLEN2 * inOutSine(clamp01((t - TOUCH) / (IN1 - TOUCH)));
    if (head <= 1) { clearTrail(); return; }
    const L = [], R = [];
    for (let i = 0; i <= NT && TB[i].s < head; i++) {
      const p = TB[i];
      L.push(`${fx(p.x + p.nx * p.w)} ${fx(p.y + p.ny * p.w)}`);
      R.push(`${fx(p.x - p.nx * p.w)} ${fx(p.y - p.ny * p.w)}`);
    }
    const hp = ringPt(head), ht = ringTan(head), hw = wid(head);
    L.push(`${fx(hp.x - ht.y * hw)} ${fx(hp.y + ht.x * hw)}`);
    R.push(`${fx(hp.x + ht.y * hw)} ${fx(hp.y - ht.x * hw)}`);
    trailIn.innerHTML = `<path d="M${L.join("L")}L${R.reverse().join("L")}Z"/><circle cx="${fx(hp.x)}" cy="${fx(hp.y)}" r="${fx(hw)}"/><circle cx="${fx(TB[0].x)}" cy="${fx(TB[0].y)}" r="${fx(TB[0].w)}"/>`;
  }
  const trailIn = document.createElementNS("http://www.w3.org/2000/svg", "g");
  trailIn.setAttribute("fill", "url(#trailGrad)");
  elTrail.appendChild(trailIn);
  const clearTrail = () => { trailIn.innerHTML = ""; };

  const set = (id,k,v) => $(id).setAttribute(k,v), tr = (id,v) => set(id,'transform',v), alpha = (id,v) => set(id,'opacity',clamp01(v));
  const NSV = 'http://www.w3.org/2000/svg';
  const mk = (parent, tag, a) => { const e = document.createElementNS(NSV, tag); for (const k in a) e.setAttribute(k, a[k]); parent.append(e); return e; };
  const SPR = ['#ff9765','#eb60cc','#a04df5','#ffc357','#8646ee'];
  const blob = 'M-1 -.15 C-1.16 -.65 -.57 -.89 -.18 -.62 C.23 -.94 .42 -.49 .79 -.53 C1.24 -.37 1.17 .16 .83 .32 C.54 .76 .14 .47 -.22 .68 C-.63 .8 -1.13 .39 -1 -.15Z';

  // Gota: o mesmo fio, pérola, coroa e duas gotinhas da principal (a poça faz o papel do balde).
  const makeDrip = () => {
    const g = $('drip');
    return { thread: mk(g,'path',{fill:'url(#bead)'}), pearl: mk(g,'path',{fill:'url(#bead)'}),
      crown: mk(g,'path',{fill:'url(#wet)', d:'M-57 0Q-32 -3 -37 -44Q-11 -4 -3 -19Q7 -44 35 -55Q18 -11 57 0Q0 14 -57 0Z'}),
      l: mk(g,'circle',{r:8, fill:'#ffab58'}), r: mk(g,'circle',{r:10, fill:'#ee62cf'}),
      ring: mk(g,'ellipse',{fill:'none', stroke:'#ffdeb8', 'stroke-width':7}) };
  };
  const D1 = makeDrip(), D2 = makeDrip();
  const op = (e,v) => e.setAttribute('opacity', clamp01(v));
  const trE = (e,x,y,sx=1,sy=sx) => e.setAttribute('transform', `translate(${fx(x)} ${fx(y)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`);
  function drip(D, o) {
    const { x, top, wet, neck, thr, py, pop, fall, splash, sz } = o, g = py - top, wide = 42 - 36 * neck, h = 18 + 26 * neck * (1 - clamp01(fall * 4));
    op(D.thread, thr); trE(D.thread, x, top, wet);
    D.thread.setAttribute('d', `M${-wide} -7 C${-wide} 6 -6 ${g*.27} -13 ${g}H13C6 ${g*.27} ${wide} 6 ${wide} -7Z`);
    trE(D.pearl, x + 9 * fall, py, sz * pop, sz * pop * (1 + .9 * fall)); op(D.pearl, pop > 0 ? 1 : 0);
    D.pearl.setAttribute('d', `M0 ${-h}C-3 ${-h} -19 -12 -19 1A19 19 0 0 0 19 1C19 -12 3 ${-h} 0 ${-h}Z`);
    const s = Math.sin(Math.PI * splash);
    trE(D.crown, x + 9, PUD - 2, s * sz * 1.9, s * sz * 1.9 * (1.7 - splash)); op(D.crown, splash > 0 && splash < 1 ? 1 : 0);
    for (const [e, sd, hh] of [[D.l, -1, 70], [D.r, 1, 98]]) { trE(e, x + 9 + sd * 98 * splash * sz * 1.6, PUD - 4 * splash * (1 - splash) * hh * sz * 1.6, s * sz * 1.4); op(e, splash > 0 && splash < 1 ? 1 : 0); }
    const rs = 40 + 250 * sz * E(splash, 0, 1);
    D.ring.setAttribute('cx', x + 9); D.ring.setAttribute('cy', PUD); D.ring.setAttribute('rx', fx(rs)); D.ring.setAttribute('ry', fx(rs * .17));
    op(D.ring, E(splash, .03, .07) - E(splash, .3, 1));
  }
  // respingos: voam como na principal, mas caem e mancham o chão
  const drops = Array.from({length: 28}, (_, j) => ({ g: mk($('spray'),'ellipse',{fill:SPR[j%5]}), st: mk($('stains'),'path',{d:blob, fill:SPR[j%5]}),
    side: j%2 ? 1 : -1, dx: 150 + j*93%380, up: 130 + j*67%300, sz: 1.15 + (j*31%14)/16, gy: GY + 30 + j*29%75, dur: .62 + j%6*.1, del: j%3*.023 }));

  function scene(t) {
    const ta = t - TA, k = t - HIT, q = tipPose(t);
    // poça: nasce quando a primeira gota cai e respira quando o pincel mergulha e quando ele bate
    const grow = spring(P(t, .68, 1.3), 1, 6) * (1 + .34 * outCubic(P(t, HIT, HIT + .5)));
    const dip = E(ta, 1.0, 1.18) - E(ta, 1.18, 1.55), pq = .09 * dip;
    const pot = `translate(${PX} ${PUD}) scale(${fx(grow*(1+pq)*1000)/1000} ${fx(grow*(1-pq)*1000)/1000}) translate(${-PX} ${-PUD})`;
    tr('rear', pot); tr('front', pot);
    // gota 1: cai do alto e forma a poça
    { const f = P(t, .12, .68), pop = t >= .12 && f < 1 ? 1 : 0;
      drip(D1, { x: PX - 9, top: -9999, wet: 1, neck: 1, thr: 0, py: mix(-420, PUD - 4, f*f), pop, fall: f, splash: P(t, .68, 1.3), sz: 1.15 }); }
    // gota 2: o fio se estica entre a poça e as cerdas e a pérola cai de volta
    { const wet = E(ta, 1.3, 1.5), neck = E(ta, 1.45, 1.62), thr = (ta >= 1.3 && ta < 1.66) ? 1 - E(ta, 1.62, 1.66) : 0, fall = P(ta, 1.64, 1.95);
      const top = q.y + 10, hangY = tipPose(TA + 1.64).y + 16 + 39 - 6, py = fall > 0 ? mix(hangY, PUD - 4, fall*fall) : top + 16 + 39 * neck;
      drip(D2, { x: PX + 4, top, wet, neck, thr, py, pop: fall >= 1 ? 0 : (ta >= 1.3 ? wet * (1 - E(ta, 1.95, 1.96)) : 0), fall, splash: P(ta, 1.95, 2.4), sz: .95 }); }
    // o pincel é cortado na linha da poça enquanto sai dela e quando afunda de volta
    const inside = !(t < TA + 1.55 || t >= HIT);
    set('edge', 'height', 4000 + (inside ? 4000 : PUD + 8));
    alpha('jump', t >= TA && t < HIT + .9 ? 1 : 0);
    paint(t);
    alpha('track', 1 - E(t, IN1, IN1 + .3));   // o contorno cinza some quando a tinta cobre o 0
    // impacto: o 0 balança, a câmera treme, a onda corre pelo chão
    const wob = k >= 0 ? Math.sin(k * 38) * Math.exp(-k * 8) : 0;
    tr('zero', `translate(${CXr} ${GY-14}) scale(${1+.022*wob} ${1-.04*wob}) translate(${-CXr} ${-(GY-14)})`);
    tr('cam', `translate(0 ${fx(k >= 0 ? 3.2 * Math.sin(k * 58) * Math.exp(-k * 11) : 0)})`);
    const sw = P(k, 0, .6), srx = 100 + 760 * outCubic(sw);
    set('shock', 'rx', fx(srx)); set('shock', 'ry', fx(srx * .13)); alpha('shock', k >= 0 && sw < 1 ? .5 * (1 - sw) : 0);
    // duas cristas de tinta se abrem antes de soltar os respingos (as mesmas da principal)
    for (const side of [-1, 1]) {
      const v = P(k, .035, .6), burst = Math.sin(Math.PI * v), len = 355 * outCubic(v) * 1.25, h = burst * (side > 0 ? 150 : 115), id = side > 0 ? 'wingR' : 'wingL';
      tr(id, `translate(${PX} ${GY}) scale(${side} 1)`);
      set(id, 'd', `M0 0 Q${len*.41} ${-h*.11} ${len*.65} ${-h*.68} C${len*.82} ${-1.41*h} ${len} ${-h} ${len*.86} ${-.89*h} Q${len*.56} ${-h*.22} ${len*1.04} 0Z`);
    }
    // coroa grande no impacto
    { const v = P(k, 0, .5), w = 250 * outCubic(v), h = 190 * Math.sin(Math.PI * Math.min(1, v * 1.05)), by = GY + 2;
      const CR = [[-1,.5,.15],[-.74,.95,.19],[-.45,.68,.16],[-.15,1,.19],[.18,.78,.17],[.5,.98,.19],[.78,.62,.16],[1,.42,.14]];
      let cd = `M${PX-w-20} ${by}`;
      for (const [f, hf, hw] of CR) { const hc = h*hf, xc = PX + f*w, xa = xc - hw*w, xb = xc + hw*w, xt = xc + f*hc*.28, r = hw*w*.55;
        cd += `L${fx(xa)} ${by}C${fx(xa)} ${fx(by-hc*.7)} ${fx(xt-r)} ${fx(by-hc)} ${fx(xt)} ${fx(by-hc)}C${fx(xt+r)} ${fx(by-hc)} ${fx(xb)} ${fx(by-hc*.7)} ${fx(xb)} ${by}`; }
      set('bigcrown', 'd', cd + `L${PX+w+20} ${by}Q${PX} ${by+24} ${PX-w-20} ${by}Z`);
      alpha('bigcrown', k >= 0 && v < 1 ? Math.sqrt(Math.sin(Math.PI * v)) : 0); }
    // respingos que mancham o chão
    for (const d of drops) {
      const age = k - d.del - .02, v = clamp01(age / d.dur), dx = d.side * d.dx, xx = PX + dx * (1 - (1-v)**2), yy = mix(GY - 6, d.gy, v) - 4 * d.up * v * (1 - v);
      const size = (8 + (d.dx % 7) * 2) * d.sz * Math.pow(Math.sin(v * Math.PI), .5);
      d.g.setAttribute('transform', `translate(${fx(xx)} ${fx(yy)}) rotate(${fx(Math.atan2(4*d.up*(2*v-1) + (d.gy-GY), dx*2*(1-v)) * 180 / Math.PI)})`);
      d.g.setAttribute('rx', fx(size * (1.86 - .92*v))); d.g.setAttribute('ry', fx(size * .86)); op(d.g, age >= 0 && v < 1 ? 1 : 0);
      const land = age - d.dur, b = outCubic(clamp01(land / .3)), r = (14 + d.dx % 9 * 2) * d.sz;
      d.st.setAttribute('transform', `translate(${fx(PX+dx)} ${fx(d.gy)}) scale(${fx(r*(.9+1.7*b))} ${fx(r*(.3+.28*b))})`); op(d.st, E(land, 0, .06));
    }
  }

  // ---------- relógio: toca uma vez e fica no último quadro; "Pintar novamente" repete ----------
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let clock = reduced ? LOOP : 0, last = 0, raf = 0;
  function tick(now) {
    // limita o salto de tempo: se o navegador engasgar, a animação não "pula" cenas inteiras
    if (last) clock = Math.min(clock + Math.min((now - last) / 1000, .1), LOOP);
    last = now; scene(clock);
    raf = clock < LOOP ? requestAnimationFrame(tick) : 0;
  }
  function sync() {
    cancelAnimationFrame(raf); last = 0; scene(clock);
    if (clock < LOOP && !document.hidden) raf = requestAnimationFrame(tick);
  }
  const replay = () => { clock = 0; sync(); };
  $('replay').onclick = replay;
  document.addEventListener('visibilitychange', sync);
  window.at = t => { clock = clamp(t, 0, LOOP); cancelAnimationFrame(raf); last = 0; scene(clock); };
  sync();

})();
