// ALS deck runtime, three modes from one file:
//   (default)   the audience deck: ← → / PgUp PgDn / space / click, F fullscreen, P opens the presenter view
//   ?presenter  presenter view for a second screen: current + next slide, timer, editable cues; drives the deck and follows it
//   ?embed      a bare slide, used for the presenter view's previews
// Windows talk with postMessage (works between file:// pages, where direct scripting is blocked).
(function () {
  const params = new URLSearchParams(location.search);
  const MODE = params.has('presenter') ? 'presenter' : params.has('embed') ? 'embed' : 'deck';
  const slides = [...document.querySelectorAll('#deck .slide')];
  const N = slides.length;
  const deckEl = document.getElementById('deck');
  const clamp = (n) => Math.max(0, Math.min(N - 1, n));
  const fromHash = () => clamp((parseInt(location.hash.slice(1), 10) || 1) - 1);
  const isField = (t) => t && t.closest && t.closest('input, button, select, textarea');
  const NEXT = ['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'], PREV = ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'];

  if (MODE === 'presenter') return presenter();

  // ------------------------------------------------------------ deck / embed
  document.body.classList.add('mode-' + MODE);
  const hud = document.getElementById('hud');
  let i = fromHash(), presenterWin = null;

  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    deckEl.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  function show(n, quiet) {
    i = clamp(n);
    slides.forEach((el, k) => el.classList.toggle('active', k === i));
    if (hud) hud.textContent = `${i + 1} / ${N}   ·   ← → navigate   F fullscreen`;
    history.replaceState(null, '', location.pathname + location.search + '#' + (i + 1));
    if (!quiet && presenterWin && !presenterWin.closed) presenterWin.postMessage({ als: 'slide', i }, '*');
  }
  function openPresenter() {
    if (presenterWin && !presenterWin.closed) { presenterWin.focus(); return; }
    presenterWin = window.open(location.pathname + '?presenter#' + (i + 1), 'als-presenter', 'width=1440,height=900');
  }

  window.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.als === 'goto') { if (MODE === 'deck') presenterWin = e.source; show(d.i, true); }
    if (d.als === 'hello' && MODE === 'deck') { presenterWin = e.source; e.source.postMessage({ als: 'slide', i }, '*'); }
  });

  if (MODE === 'deck') {
    document.addEventListener('keydown', (e) => {
      if (isField(e.target)) return;                       // a focused control keeps its keys
      if (NEXT.includes(e.key)) { e.preventDefault(); show(i + 1); }
      else if (PREV.includes(e.key)) { e.preventDefault(); show(i - 1); }
      else if (e.key === 'Home') show(0);
      else if (e.key === 'End') show(N - 1);
      else if (e.key.toLowerCase() === 'f') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
      else if (e.key.toLowerCase() === 'p') openPresenter();
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.ix')) show(i + (e.clientX < innerWidth / 3 ? -1 : 1)); });
  }
  window.addEventListener('resize', fit);
  fit(); show(i, true);

  // ------------------------------------------------------------ presenter view
  function presenter() {
    const titles = slides.map((el) => el.dataset.title || '');
    const asides = slides.map((el) => ((el.querySelector('aside.notes') || {}).textContent || '').trim());
    const base = Object.assign({}, window.CUES || {});
    const targets = window.CUE_TARGETS || {};
    const LS = 'als-cues-edits';
    const load = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } };
    const store = () => { try { localStorage.setItem(LS, JSON.stringify(edits)); } catch (e) { /* private window: edits live until closed */ } };
    let edits = load(), fileHandle = null;
    const cue = (n) => (n in edits ? edits[n] : n in base ? base[n] : asides[n - 1] || '');

    document.title = 'Presenter view · ' + document.title;
    document.getElementById('stage').remove();
    ['hud', 'notes'].forEach((id) => { const el = document.getElementById(id); if (el) el.remove(); });
    document.body.className = 'presenter';
    const src = location.pathname + '?embed#';
    document.body.insertAdjacentHTML('beforeend', `
      <div class="pv">
        <header class="pv-top">
          <div class="pv-count"><b data-cur></b><span>/ ${N}</span></div>
          <div class="pv-title" data-title></div>
          <div class="pv-time">
            <span class="pv-lbl">Elapsed</span><b data-elapsed>0:00</b>
            <span class="pv-tgt" data-target></span>
            <button data-timer>Start</button><button data-reset class="ghost">Reset</button>
          </div>
          <div class="pv-clock" data-clock></div>
        </header>
        <main class="pv-main">
          <section class="pv-left">
            <div class="pv-frame"><iframe data-f="cur" src="${src}1" title="Current slide" tabindex="-1"></iframe></div>
            <div class="pv-nav"><button data-prev>← Previous</button><button data-next class="primary">Next →</button></div>
            <p class="pv-help">Keys work here or on the deck: ← → · PgUp PgDn · clicker. Edit cues on the right; PgUp/PgDn still change slides while typing.</p>
          </section>
          <section class="pv-right">
            <div class="pv-nexth"><span class="pv-lbl">Next</span><span data-nexttitle></span></div>
            <div class="pv-frame small"><iframe data-f="nxt" src="${src}2" title="Next slide" tabindex="-1"></iframe></div>
            <div class="pv-cueh">
              <span class="pv-lbl">Cues · slide <b data-cn></b></span>
              <span class="pv-status" data-status></span>
              <button data-smaller class="ghost" aria-label="Smaller text">A−</button><button data-bigger class="ghost" aria-label="Larger text">A+</button>
              <button data-revert class="ghost">Revert slide</button><button data-save>Save cues file</button>
            </div>
            <textarea data-cues spellcheck="false" aria-label="Cues for this slide"></textarea>
          </section>
        </main>
      </div>`);
    const $ = (s) => document.querySelector(s);
    const fCur = $('[data-f=cur]'), fNxt = $('[data-f=nxt]'), ta = $('[data-cues]'), status = $('[data-status]');
    let i = fromHash(), started = null, pausedAt = 0, running = false, size = 26;

    const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    const secs = (t) => { const [m, s] = String(t).split(':').map(Number); return m * 60 + s; };
    const elapsed = () => (running ? (Date.now() - started) / 1000 : pausedAt);
    function tick() {
      const e = elapsed();
      $('[data-elapsed]').textContent = mmss(e);
      const t = targets[i + 1];
      const tgt = $('[data-target]');
      tgt.textContent = t ? `finish this slide by ${t}` : '';
      tgt.classList.toggle('late', !!t && e > secs(t) + 20);
      $('[data-clock]').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    function timer(on) {
      if (on === running) return;
      if (on) { started = Date.now() - pausedAt * 1000; running = true; }
      else { pausedAt = elapsed(); running = false; }
      $('[data-timer]').textContent = running ? 'Pause' : (pausedAt ? 'Resume' : 'Start');
    }
    setInterval(tick, 500);

    function setStatus() {
      const n = Object.keys(edits).length;
      status.textContent = n ? `${n} slide${n > 1 ? 's' : ''} edited here, not yet in the cues file` : 'Cues file is up to date';
      status.classList.toggle('dirty', !!n);
    }
    function render() {
      $('[data-cur]').textContent = i + 1;
      $('[data-title]').textContent = titles[i];
      $('[data-nexttitle]').textContent = i + 1 < N ? titles[i + 1] : 'End of deck';
      $('[data-cn]').textContent = i + 1;
      if (document.activeElement !== ta) ta.value = cue(i + 1);
      ta.style.fontSize = size + 'px';
      fCur.contentWindow.postMessage({ als: 'goto', i }, '*');
      fNxt.contentWindow.postMessage({ als: 'goto', i: Math.min(i + 1, N - 1) }, '*');
      fNxt.parentElement.classList.toggle('end', i + 1 >= N);
      setStatus(); tick();
    }
    function go(n) {
      const was = i; i = clamp(n);
      if (i !== was && !running && !pausedAt) timer(true);    // the clock starts with the first move
      ta.value = cue(i + 1);
      render();
      if (window.opener && !window.opener.closed) window.opener.postMessage({ als: 'goto', i }, '*');
    }

    ta.addEventListener('input', () => {
      const n = i + 1, v = ta.value;
      if (v === (n in base ? base[n] : asides[n - 1])) delete edits[n]; else edits[n] = v;
      store(); setStatus();
    });
    $('[data-revert]').onclick = () => { delete edits[i + 1]; store(); ta.value = cue(i + 1); setStatus(); };
    $('[data-smaller]').onclick = () => { size = Math.max(16, size - 2); render(); };
    $('[data-bigger]').onclick = () => { size = Math.min(44, size + 2); render(); };
    $('[data-prev]').onclick = () => go(i - 1);
    $('[data-next]').onclick = () => go(i + 1);
    $('[data-timer]').onclick = () => timer(!running);
    $('[data-reset]').onclick = () => { running = false; pausedAt = 0; $('[data-timer]').textContent = 'Start'; tick(); };

    function serialise() {
      const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, "'").replace(/\$\{/g, '$ {');
      const lines = ['// ALS presenter cues: one entry per slide, shown in the presenter view (press P in the deck).',
        '// Edit the text between the backticks. Lines starting with "- " are bullets; indent with two spaces for sub-bullets.',
        '// Keep this file in the same folder as ALS_Deck.html. You can also edit cues in the presenter view and press "Save cues file".',
        'window.CUES = {'];
      for (let n = 1; n <= N; n++) lines.push(`  ${n}: \`${esc(cue(n))}\`,`);
      lines.push('};', '', '// Finish-by times from the 15-minute timing plan (m:ss, cumulative). The presenter view compares these to the timer.',
        'window.CUE_TARGETS = ' + JSON.stringify(targets) + ';', '');
      return lines.join('\n');
    }
    $('[data-save]').onclick = async () => {
      const text = serialise();
      try {
        if (window.showSaveFilePicker) {
          if (!fileHandle) fileHandle = await window.showSaveFilePicker({ suggestedName: 'ALS_Cues.js', types: [{ description: 'Cues file', accept: { 'text/javascript': ['.js'] } }] });
          const w = await fileHandle.createWritable(); await w.write(text); await w.close();
        } else {
          const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'text/javascript' })), download: 'ALS_Cues.js' });
          a.click(); URL.revokeObjectURL(a.href);
        }
        for (let n = 1; n <= N; n++) base[n] = cue(n);
        edits = {}; store(); setStatus();
        status.textContent = fileHandle ? `Saved to ${fileHandle.name}` : 'Downloaded ALS_Cues.js: move it next to the deck';
      } catch (err) {
        if (err.name !== 'AbortError') { status.textContent = 'Could not save: ' + err.message; status.classList.add('dirty'); }
      }
    };

    document.addEventListener('keydown', (e) => {
      const typing = e.target === ta;
      if (e.key === 'Escape' && typing) { ta.blur(); return; }
      if (e.key === 'PageDown' || (!typing && !isField(e.target) && NEXT.includes(e.key))) { e.preventDefault(); go(i + 1); }
      else if (e.key === 'PageUp' || (!typing && !isField(e.target) && PREV.includes(e.key))) { e.preventDefault(); go(i - 1); }
    });
    window.addEventListener('message', (e) => {
      const d = e.data || {};
      if (d.als === 'slide') { if (d.i !== i && !running && !pausedAt) timer(true); i = clamp(d.i); ta.blur(); render(); }
    });
    [fCur, fNxt].forEach((f) => f.addEventListener('load', render));
    if (window.opener) window.opener.postMessage({ als: 'hello' }, '*');
    render();
  }
})();
