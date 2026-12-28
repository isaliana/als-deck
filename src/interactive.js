// Live exhibits. Illustrative models only, not calibrated to a real portfolio.
//   #lab13  static: 1,000 antithetic paths -> fan, sample paths, and the Monte Carlo cost of a 2% floor
//   #lab22  crediting basis, guarantee floor, spread -> rate-cycle chart, squeeze (A) and lapse-pressure (B) zones
(function () {
  const C = {
    accent: '#2F62AB', green: '#AFF3B5', pink: '#F0BBC9', tint: '#DCE8F7', blue: '#BED5F1',
    ground: '#EFF4FA', navy: '#1F2A44', line: '#8592A8', muted2: '#55617A',
    muted: '#6E6E6E', rule: '#D9D9D9', hair: '#EDEDED', ink: '#182035',
  };
  const FONT = 'Arial, Helvetica, sans-serif';

  // Controls: segmented buttons, toggles and sliders drop focus after use so ← → keep driving the deck.
  function wireControls(root, state, render) {
    root.querySelectorAll('.seg').forEach((seg) => {
      seg.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        seg.querySelectorAll('button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
        Object.assign(state, JSON.parse(b.dataset.set)); b.blur(); render();
      });
    });
    root.querySelectorAll('.tog').forEach((t) => {
      t.addEventListener('click', () => {
        const on = !t.classList.contains('on');
        t.classList.toggle('on', on); t.setAttribute('aria-pressed', on);
        state[t.dataset.key] = on; t.blur(); render();
      });
    });
    root.querySelectorAll('input[type=range]').forEach((r) => {
      const out = root.querySelector(`output[for="${r.id}"]`);
      const sync = () => {
        state[r.dataset.key] = +r.value;
        out.textContent = (+r.value).toFixed(2) + '%';
        r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
      };
      r.addEventListener('input', () => { sync(); render(); });
      r.addEventListener('change', () => r.blur());
      sync();
    });
  }

  // ---------------------------------------------------------------- slide 13
  function scenarioLab(root) {
    const cv = root.querySelector('canvas');
    const W = 800, H = 400, K = 3;
    cv.width = W * K; cv.height = H * K;
    const g = cv.getContext('2d'); g.setTransform(K, 0, 0, K, 0, 0);
    const x0 = 64, x1 = 780, y0 = 20, y1 = 350, T = 30, STEPS = 60, dt = T / STEPS;
    const X = (s) => x0 + (x1 - x0) * s / T, Y = (v) => y1 - (y1 - y0) * v / 8;
    const med = (s) => 3 + 1.3 * (1 - Math.exp(-s / 12)), sd = (s) => 0.42 * Math.sqrt(s);
    const FLOOR = 2, MAXN = 1000;

    let a = 20261001;                                   // seeded: the same paths every time the deck opens
    const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const Z = new Float64Array(MAXN * STEPS);
    for (let i = 0; i < Z.length; i += 2) {
      const r = Math.sqrt(-2 * Math.log(1 - rnd())), th = 2 * Math.PI * rnd();
      Z[i] = r * Math.cos(th); Z[i + 1] = r * Math.sin(th);
    }
    const path = (i, sign) => {
      const r = new Float64Array(STEPS + 1); let w = 0; r[0] = med(0);
      for (let k = 1; k <= STEPS; k++) { w += sign * Z[i * STEPS + k - 1] * Math.sqrt(dt); r[k] = med(k * dt) + 0.42 * w; }
      return r;
    };
    // guarantee cost = average annual shortfall below the floor, in bp
    const cost = (r) => { let s = 0; for (let k = 1; k <= STEPS; k++) s += Math.max(FLOOR - r[k], 0); return s / STEPS * 100; };

    const est = root.querySelector('[data-est]'), ci = root.querySelector('[data-ci]');
    const state = { n: 1000, anti: true };

    const txt = (s, x, y, col, size, weight, align, halo) => {
      g.font = `${weight || 400} ${size}px ${FONT}`; g.textAlign = align || 'left';
      if (halo) { g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText(s, x, y); }
      g.fillStyle = col; g.fillText(s, x, y);
    };
    const band = (z, fill) => {
      g.beginPath();
      for (let k = 0; k <= STEPS; k++) g.lineTo(X(k * dt), Y(med(k * dt) + z * sd(k * dt)));
      for (let k = STEPS; k >= 0; k--) g.lineTo(X(k * dt), Y(med(k * dt) - z * sd(k * dt)));
      g.closePath(); g.fillStyle = fill; g.fill();
    };

    function render() {
      const { n, anti } = state, paths = [], samples = [];
      if (anti) for (let i = 0; i < n / 2; i++) { const p = path(i, 1), q = path(i, -1); paths.push(p, q); samples.push((cost(p) + cost(q)) / 2); }
      else for (let i = 0; i < n; i++) { const p = path(i, 1); paths.push(p); samples.push(cost(p)); }
      const m = samples.reduce((s, v) => s + v, 0) / samples.length;

      g.clearRect(0, 0, W, H);
      for (const lv of [2, 4, 6]) {
        g.strokeStyle = C.hair; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, Y(lv)); g.lineTo(x1, Y(lv)); g.stroke();
        txt(lv + '%', x0 - 12, Y(lv) + 6, C.muted, 17, 400, 'right');
      }
      band(1.645, 'rgba(200,220,244,.6)'); band(0.674, 'rgba(150,185,228,.7)');

      g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
      g.strokeStyle = C.navy; g.lineWidth = n > 100 ? 0.6 : 1.2; g.globalAlpha = 0.55 * Math.pow(10 / n, 0.6);
      for (const r of paths) { g.beginPath(); for (let k = 0; k <= STEPS; k++) g.lineTo(X(k * dt), Y(r[k])); g.stroke(); }
      g.restore(); g.globalAlpha = 1;

      g.strokeStyle = C.rule; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x1, y1); g.stroke();
      g.setLineDash([8, 6]); g.strokeStyle = C.muted2; g.beginPath(); g.moveTo(x0, Y(FLOOR)); g.lineTo(x1, Y(FLOOR)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = C.accent; g.lineWidth = 3; g.beginPath(); for (let k = 0; k <= STEPS; k++) g.lineTo(X(k * dt), Y(med(k * dt))); g.stroke();

      txt('90% of paths', X(T) - 4, Y(med(T) + 1.645 * sd(T)) + 22, C.muted2, 17, 700, 'right', true);
      txt('50%', X(T) - 4, Y(med(T) + 0.674 * sd(T)) - 8, C.accent, 17, 700, 'right', true);
      txt('median', X(T) - 4, Y(med(T)) + 24, C.accent, 17, 700, 'right', true);
      txt('2% guarantee floor', x0 + 8, Y(FLOOR) + 24, C.muted2, 17, 700, 'left', true);
      txt('t0', x0, y1 + 32, C.muted, 17); txt('t + 30y', x1, y1 + 32, C.muted, 17, 400, 'right');

      est.textContent = `${m.toFixed(1)} bp`;
      ci.textContent = `averaged across all ${n.toLocaleString('en')} paths`;
    }
    render();
  }

  // ---------------------------------------------------------------- slide 22
  function creditingLab(root) {
    const { ts, market, earned } = JSON.parse(root.querySelector('script.data').textContent);
    const svg = root.querySelector('svg.cred');
    const x0 = 70, x1 = 800, y0 = 24, y1 = 450, T = 20, dt = ts[1] - ts[0];
    const X = (s) => x0 + (x1 - x0) * s / T, Y = (v) => y1 - (y1 - y0) * v / 6;
    const state = { basis: 'portfolio', floor: 2, spread: 1 };
    const outA = root.querySelector('[data-a]'), outB = root.querySelector('[data-b]');

    const pl = (p) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const line = (arr) => pl(arr.map((v, i) => [X(ts[i]), Y(v)]));
    const between = (top, bot, i0, i1) => {
      const p = [];
      for (let i = i0; i <= i1; i++) p.push([X(ts[i]), Y(top[i])]);
      for (let i = i1; i >= i0; i--) p.push([X(ts[i]), Y(bot[i])]);
      return pl(p);
    };
    const runs = (mask) => {
      const r = []; let s = -1;
      mask.forEach((m, i) => { if (m && s < 0) s = i; if (!m && s >= 0) { r.push([s, i - 1]); s = -1; } });
      if (s >= 0) r.push([s, mask.length - 1]);
      return r;
    };
    const tx = (x, y, s, col, size, weight, anchor, halo) =>
      `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" fill="${col}" font-weight="${weight}" text-anchor="${anchor}"` +
      (halo ? ' stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke"' : '') + `>${s}</text>`;
    const marker = (x, y, letter, fill) =>
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${fill}" stroke="#fff" stroke-width="2"/>` + tx(x, y + 7, letter, '#fff', 19, 700, 'middle');

    function render() {
      const base = state.basis === 'portfolio' ? earned : market;
      const cred = base.map((v) => Math.max(v - state.spread, state.floor));
      const A = cred.map((c, i) => c > earned[i] - state.spread + 0.02);   // earning less than the target spread
      const B = cred.map((c, i) => market[i] - c > 1.5);                     // declared rate trails the market by >1.5%
      let h = '';
      for (const v of [0, 2, 4, 6]) {
        h += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="${v ? C.hair : C.rule}" stroke-width="${v ? 1 : 1.5}"/>`;
        h += tx(x0 - 14, Y(v) + 6, v + '%', C.muted, 18, 400, 'end');
      }
      for (const s of [0, 5, 10, 15, 20]) h += tx(X(s), y1 + 32, 'Year ' + s, C.muted, 17, 400, 'middle');
      const rA = runs(A), rB = runs(B);
      for (const [i0, i1] of rB) h += `<polygon points="${between(market, cred, i0, i1)}" fill="${C.ground}"/>`;
      for (const [i0, i1] of rA) h += `<polygon points="${between(cred, earned, i0, i1)}" fill="${C.blue}"/>`;
      h += `<line x1="${x0}" y1="${Y(state.floor)}" x2="${x1}" y2="${Y(state.floor)}" stroke="${C.muted2}" stroke-width="1.5" stroke-dasharray="8 6"/>`;
      h += `<polyline points="${line(market)}" fill="none" stroke="${C.line}" stroke-width="2.5"/>`;
      h += `<polyline points="${line(earned)}" fill="none" stroke="${C.navy}" stroke-width="3"/>`;
      h += `<polyline points="${line(cred)}" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linejoin="round"/>`;

      // direct labels, nudged apart when their end values crowd
      const labs = [[market.at(-1), 'New-money yield', C.muted2, 700], [earned.at(-1), 'Portfolio earned yield', C.navy, 700],
                    [cred.at(-1), 'Credited rate', C.accent, 700], [state.floor, 'Guarantee floor', C.muted2, 400]]
        .map(([v, t, c, w]) => ({ y: Y(v) + 6, t, c, w })).sort((p, q) => p.y - q.y);
      for (let i = 1; i < labs.length; i++) if (labs[i].y - labs[i - 1].y < 26) labs[i].y = labs[i - 1].y + 26;
      for (const l of labs) h += tx(x1 + 16, l.y, l.t, l.c, 19, l.w, 'start');

      // one marker per zone type, at the middle of its longest run
      const longest = (r) => r.reduce((b, x) => (x[1] - x[0] > b[1] - b[0] ? x : b), r[0]);
      if (rA.length) {
        const [i0, i1] = longest(rA), i = (i0 + i1) >> 1, x = X(ts[i]), my = Y(0.75);
        const right = x < 560;
        h += `<line x1="${x.toFixed(1)}" y1="${my - 17}" x2="${x.toFixed(1)}" y2="${Y((cred[i] + earned[i]) / 2).toFixed(1)}" stroke="${C.accent}" stroke-width="1.5"/>`;
        h += marker(x, my, 'A', C.accent) + tx(x + (right ? 26 : -26), my + 7, 'Spread squeezed', C.accent, 18, 700, right ? 'start' : 'end', true);
      }
      if (rB.length) {
        const [i0, i1] = longest(rB), i = (i0 + i1) >> 1, x = X(ts[i]), my = Y((market[i] + cred[i]) / 2);
        h += marker(x, my, 'B', C.navy) + tx(x - 26, my + 7, 'Lapse pressure', C.navy, 18, 700, 'end', true);
      }
      svg.innerHTML = h;
      outA.textContent = Math.round(A.filter(Boolean).length * dt);
      outB.textContent = Math.round(B.filter(Boolean).length * dt);
    }
    wireControls(root, state, render);
    render();
  }

  const s13 = document.getElementById('lab13'); if (s13) scenarioLab(s13);
  const s22 = document.getElementById('lab22'); if (s22) creditingLab(s22);
})();
