// ImmaniVerse saving. Games keep their progress in this browser's storage; this file
// lets the player choose when that progress counts as saved.
//   IVSave.open(id, frame)  when a game opens: remembers the last saved state
//   IVSave.save()           the Save button: the current progress becomes the saved state
//   IVSave.ask(go)          leaving: if anything changed since the last save, asks
//                           "Save and leave", "Stay" or "Leave", then calls go()
//   IVSave.recover()        every ImmaniVerse page calls this on load: if the player left
//                           without saving (or closed the page), the last save comes back
// A game whose progress lives only in memory defines window.__immaniSave() to write it
// to storage; it is called before every save and every "did anything change" check.
(function () {
  const PRE = 'immaniverse:', PK = 'immaniverse:pending';
  const ls = window.localStorage;

  function snap() {
    const o = {};
    try { for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (k && !k.startsWith(PRE)) o[k] = ls.getItem(k); } } catch {}
    return o;
  }
  function restore(s) {
    try {
      const cur = snap();
      for (const k in cur) if (!(k in s)) ls.removeItem(k);
      for (const k in s) if (cur[k] !== s[k]) ls.setItem(k, s[k]);
    } catch {}
  }
  function same(a, b) {
    const ka = Object.keys(a);
    if (ka.length !== Object.keys(b).length) return false;
    return ka.every(k => a[k] === b[k]);
  }

  let base = null, frame = null, id = null, dialog = null;

  function remember() { try { ls.setItem(PK, JSON.stringify({ id, base })); } catch {} }

  const IVSave = {
    recover() {
      try {
        const p = JSON.parse(ls.getItem(PK) || 'null');
        if (p && p.base) restore(p.base);
        ls.removeItem(PK);
      } catch {}
    },
    open(gameId, iframe) {
      IVSave.recover();
      id = gameId; frame = iframe; base = snap(); remember();
      // Many games write their starting state as soon as they open. That is not progress,
      // so the saved point moves to just after the game has loaded.
      const opened = base;
      iframe.addEventListener('load', () => setTimeout(() => {
        if (base === opened && frame === iframe) { IVSave.flush(); base = snap(); remember(); }
      }, 1500), { once: true });
    },
    flush() {
      try { const w = frame && frame.contentWindow; if (w && typeof w.__immaniSave === 'function') w.__immaniSave(); } catch {}
    },
    dirty() {
      if (!base) return false;
      IVSave.flush();
      return !same(snap(), base);
    },
    save() {
      if (!base) return;
      IVSave.flush();
      base = snap(); remember();
    },
    // keep: true saves first, false puts back the last save. The page that opens next
    // calls recover(), which puts the saved state back once more in case the game wrote
    // to storage while it was closing.
    close(keep) {
      if (!base) return;
      if (keep) IVSave.save();
      if (frame) frame.src = 'about:blank';
      restore(base);
      base = null;
    },
    ask(go) {
      if (!IVSave.dirty()) { IVSave.close(true); go(); return; }
      show(choice => {
        if (choice === 'stay') return;
        IVSave.close(choice === 'save');
        go();
      });
    },
  };

  function show(done) {
    if (!dialog) {
      const css = document.createElement('style');
      css.textContent = `
.ivs-back[hidden]{display:none}
.ivs-back{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:16px;background:#03041099}
.ivs-back,.ivs-back *{box-sizing:border-box}
.ivs-box{width:min(380px,100%);background:#141633;color:#f3f2ff;border:1px solid #ffffff26;border-radius:16px;padding:22px 20px 18px;box-shadow:0 20px 60px #0009;font:16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
.ivs-box h2{margin:0 0 6px;font-size:1.2rem}
.ivs-box p{margin:0 0 18px;color:#c8c5ee}
.ivs-row{display:flex;flex-wrap:wrap;gap:8px}
.ivs-row button{flex:1 1 30%;min-height:42px;padding:8px 10px;border-radius:10px;border:1px solid #ffffff26;background:#ffffff12;color:#f3f2ff;font:600 .95rem system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer}
.ivs-row button:hover{background:#ffffff22}
.ivs-row button:focus-visible{outline:2px solid #c7a6ff;outline-offset:2px}
.ivs-row .ivs-save{background:linear-gradient(90deg,#9ad8ff,#c7a6ff);color:#0b0b25;border-color:transparent}
.ivs-row .ivs-leave{color:#ffb4b4;border-color:#ff8a8a66}`;
      document.head.appendChild(css);
      dialog = document.createElement('div');
      dialog.className = 'ivs-back';
      dialog.hidden = true;
      dialog.innerHTML = `<div class="ivs-box" role="alertdialog" aria-modal="true" aria-labelledby="ivs-t" aria-describedby="ivs-d">
        <h2 id="ivs-t">Are you sure you want to leave?</h2>
        <p id="ivs-d">Your progress is not saved.</p>
        <div class="ivs-row">
          <button type="button" class="ivs-save" data-c="save">Save and leave</button>
          <button type="button" data-c="stay">Stay</button>
          <button type="button" class="ivs-leave" data-c="leave">Leave</button>
        </div></div>`;
      document.body.appendChild(dialog);
    }
    const finish = c => { dialog.hidden = true; dialog.onclick = null; removeEventListener('keydown', key, true); done(c); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); finish('stay'); } };
    dialog.onclick = e => { const b = e.target.closest('button'); if (b) finish(b.dataset.c); else if (e.target === dialog) finish('stay'); };
    addEventListener('keydown', key, true);
    dialog.hidden = false;
    dialog.querySelector('[data-c="save"]').focus();
  }

  window.IVSave = IVSave;
})();
