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

  const $ = id => document.getElementById("actor-" + id);
  const elBrush = $("brush"), elSquash = $("squash"), elCabo = $("caboG"),
        elCerdasP = $("cerdasP"), elTrasP = $("trasP"), elVirola = $("virolaShape"),
        elGCabo = $("gCabo"), elGTras = $("gTras"), elGCerdas = $("gCerdas"),
        elLuz = $("luzLayer"), elSheen = $("sheen"), elTrail = $("trail");

  // ---------- linha do tempo (segundos) ----------
  // 1) monta em pé, no centro (como a opção A)
  // 2) ainda assentando, levanta e recua para a esquerda inclinando (pega impulso)
  // 3) encosta e pinta de volta até o centro, ficando em pé (como a B)
  // 4) a pincelada é puxada para dentro do pincel, brilho   5) desmonta no centro (como a A)
  const S = 74;                          // tamanho do quadradinho inicial
  const WIND = 1.22, TOUCH = 1.86, IN1 = 2.90;
  const OUT0 = IN1 + 2.25, LOOP = OUT0 + 1.15;
  const BACK_X = -430;

  function pose(t) {
    const dx  = track(t, [[WIND, 0], [TOUCH, BACK_X, inOutSine], [IN1, 0, inOutCubic]]);
    const dy  = track(t, [[WIND, 0], [WIND + 0.3, -34, outCubic], [TOUCH, 0, inCubic],
                          [TOUCH + 0.4, 10, inOutSine], [IN1, 0, inOutSine]]);
    const rot = track(t, [[WIND, 0], [TOUCH, 36, inOutSine], [TOUCH + 0.4, 31, inOutSine], [IN1 + 0.3, 0, springWobble]]);
    return { dx, dy, rot, sc: 1, op: 1 };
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
    .translate(TIP.x + q.dx, TIP.y + q.dy).rotate(q.rot).scale(q.sc).translate(-TIP.x, -TIP.y);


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

  function render(t) {
    const q = pose(t);
    const m = poseMatrix(q);
    elBrush.setAttribute("transform", m.toString());
    assemble(t);

    // Encostada: as cerdas amassam contra a "tela" e voltam
    const sq = track(t, [[IN1 - 0.05, 0], [IN1 + 0.1, 0.8, outCubic], [IN1 + 0.65, 0, spring]]);

    // Cerdas flexíveis: curvam com o arrasto, abrem na encostada e balançam até parar
    if (!SIM) buildSim();
    const bend = simAt(SIM.bend, t), spread = 0.14 * sq, press = 24 * sq;
    const dC = bendD(CERDAS, bend, spread, press);
    elCerdasP.setAttribute("d", dC); elLuz.setAttribute("d", dC);
    elTrasP.setAttribute("d", bendD(TRAS, bend * 0.9, spread, press));

    // Rastro de tinta: amostra o caminho da ponta nos últimos instantes
    drawStroke(t);

    // Luz quente e reflexo
    elLuz.setAttribute("opacity", track(t, [[IN1, 0], [IN1 + 0.6, 1, inOutSine], [OUT0, 1], [OUT0 + 0.2, 0]]).toFixed(3));
    const sweep = (t0, dur) => {
      const p = (t - t0) / dur;
      if (p < 0 || p > 1) return null;
      return { x: -140 + 800 * inOutSine(p), o: Math.sin(Math.PI * p) };
    };
    const s = sweep(IN1 + 0.55, 0.95) || sweep(IN1 + 1.75, 1.0);
    if (s) {
      elSheen.setAttribute("opacity", (0.75 * s.o).toFixed(3));
      elSheen.setAttribute("transform", `translate(${s.x.toFixed(1)} 0) skewX(-18)`);
    } else elSheen.setAttribute("opacity", "0");
  }

  // Pincelada: começa quando o pincel encosta, fica inteira um instante depois que ele
  // para e então é puxada para dentro das cerdas (a cauda corre até a ponta).
  function drawStroke(t) {
    const a = TOUCH, b = IN1;
    const head = Math.min(t, b);
    const tail = track(t, [[IN1 + 0.2, a], [IN1 + 0.62, b, inOutCubic]]);
    if (t < a || tail >= head - 0.004) { clearTrail(false); return; }
    const N = 36, pts = [];
    for (let i = 0; i <= N; i++) {
      const ti = tail + (head - tail) * (i / N);
      pts.push(TIP.matrixTransform(poseMatrix(pose(ti))));
    }
    // largura parecida com a das cerdas inclinadas; fina na cauda, cheia na ponta
    const L = [], R = [];
    const full = clamp01((b - a) > 0 ? (head - tail) / (b - a) : 0);
    // a faixa segue a direção geral do traço (evita "dentes" onde o pincel desce para encostar)
    let nx = -(pts[N].y - pts[0].y), ny = pts[N].x - pts[0].x;
    { const n = Math.hypot(nx, ny) || 1; nx /= n; ny /= n; if (Math.hypot(nx, ny) < 0.5) { nx = 0; ny = 1; } }
    // espessura conforme a distância percorrida (no início o pincel anda devagar)
    const acc = [0];
    for (let i = 1; i <= N; i++) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    const total = acc[N] || 1;
    for (let i = 0; i <= N; i++) {
      const k = acc[i] / total, w = 15 + 29 * (1 - Math.pow(1 - k, 3)) * (0.6 + 0.4 * full);
      const c = pts[i];
      L.push(`${(c.x + nx * w).toFixed(1)} ${(c.y + ny * w).toFixed(1)}`);
      R.push(`${(c.x - nx * w).toFixed(1)} ${(c.y - ny * w).toFixed(1)}`);
    }
    const hw = (15 + 29 * (0.6 + 0.4 * full)).toFixed(1);
    trailIn.setAttribute("opacity", "1");
    trailIn.innerHTML = `<path d="M${L.join("L")}A${hw} ${hw} 0 0 0 ${R[N]}L${R.reverse().join("L")}A15 15 0 0 0 ${L[0]}Z"/>`;
  }
  const trailIn = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const trailOut = document.createElementNS("http://www.w3.org/2000/svg", "g");
  for (const g of [trailIn, trailOut]) {
    g.setAttribute("fill", "url(#actor-trailGrad)");
    elTrail.appendChild(g);
  }
  const clearTrail = exit => { (exit ? trailOut : trailIn).innerHTML = ""; };

  // The animation now belongs to the one SVG that flies through the page.
  const STILL = IN1 + 1.6;
  function fly(bend=0,spread=0,press=0){
    const d= bendD(CERDAS, bend, spread, press);
    elCerdasP.setAttribute("d",d);elLuz.setAttribute("d",d);
    elTrasP.setAttribute("d",bendD(TRAS,bend*.9,spread,press));
    elSheen.setAttribute("opacity","0");
  }
  window.PincelActor={render,fly,STILL};
})();
