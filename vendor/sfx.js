// ImmaniVerse sound effects: short synthesized sounds, no audio files and no music.
// Use: SFX.play('good'). SFX.clicks() adds a soft click to every button on the page.
// The 🔊 button in the ImmaniVerse bar mutes them (saved as 'immaniverse:muted').
(function () {
  let ac = null, out = null, noise = null;
  const muted = () => { try { return localStorage.getItem('immaniverse:muted') === '1'; } catch { return false; } };

  function ctx() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ac = new C();
      out = ac.createGain();
      out.gain.value = 0.5;
      out.connect(ac.destination);
      const n = ac.sampleRate;
      noise = ac.createBuffer(1, n, n);
      const d = noise.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  // Browsers only allow sound after a tap or key press.
  ['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { try { ctx(); } catch {} }, { capture: true, passive: true }));

  function tone(f, at, dur, type, vol, f2) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  }
  function hiss(at, dur, vol, type, f1, f2) {
    const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + at;
    s.buffer = noise; fl.type = type; fl.frequency.setValueAtTime(f1, t);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.05);
  }

  const SOUNDS = {
    click: () => tone(720, 0, 0.04, 'square', 0.035),
    tick: () => tone(1100, 0, 0.03, 'sine', 0.05),
    good: () => { tone(660, 0, 0.12, 'triangle', 0.18); tone(990, 0.09, 0.2, 'triangle', 0.18); },
    bad: () => tone(240, 0, 0.3, 'sawtooth', 0.12, 110),
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.3, 'square', 0.1)),
    lose: () => tone(420, 0, 0.6, 'sawtooth', 0.14, 70),
    start: () => { tone(440, 0, 0.1, 'triangle', 0.15); tone(660, 0.1, 0.16, 'triangle', 0.15); },
    jump: () => tone(300, 0, 0.13, 'square', 0.08, 620),
    hit: () => { hiss(0, 0.08, 0.3, 'highpass', 1500); tone(160, 0, 0.1, 'square', 0.12, 80); },
    hurt: () => tone(240, 0, 0.25, 'sawtooth', 0.15, 70),
    break: () => { hiss(0, 0.12, 0.4, 'lowpass', 1400); tone(130, 0, 0.1, 'square', 0.1, 70); },
    place: () => tone(150, 0, 0.1, 'triangle', 0.3, 70),
    door: () => { tone(200, 0, 0.06, 'square', 0.08); hiss(0.03, 0.1, 0.15, 'lowpass', 600); },
    craft: () => { tone(520, 0, 0.09, 'triangle', 0.15); tone(780, 0.08, 0.14, 'triangle', 0.15); },
    pop: () => tone(380, 0, 0.12, 'sine', 0.25, 950),
    boing: () => tone(200, 0, 0.45, 'sine', 0.25, 750),
    coin: () => { tone(988, 0, 0.1, 'square', 0.08); tone(1319, 0.08, 0.22, 'square', 0.08); },
    capture: () => [660, 830, 1100].forEach((f, i) => tone(f, i * 0.06, 0.16, 'triangle', 0.14)),
    power: () => tone(300, 0, 0.35, 'sine', 0.22, 1200),
    build: () => { hiss(0, 0.1, 0.35, 'lowpass', 800); hiss(0.14, 0.1, 0.35, 'lowpass', 800); tone(220, 0, 0.18, 'square', 0.08); },
    whoosh: () => hiss(0, 0.45, 0.35, 'bandpass', 300, 2600),
    pass: () => hiss(0, 0.3, 0.12, 'bandpass', 1800, 500),
    rev: () => tone(70, 0, 0.35, 'sawtooth', 0.1, 140),
    brake: () => hiss(0, 0.25, 0.15, 'highpass', 3000, 1500),
    crash: () => { hiss(0, 0.6, 0.6, 'lowpass', 1500, 200); tone(80, 0, 0.5, 'sawtooth', 0.25, 35); },
    chime: () => [880, 1320, 1760].forEach((f, i) => tone(f, i * 0.12, 1.2, 'sine', 0.1)),
  };

  window.SFX = {
    play(name) {
      if (muted() || !SOUNDS[name]) return;
      try { if (ctx()) SOUNDS[name](); } catch {}
    },
    clicks() {
      addEventListener('click', e => {
        if (e.target.closest && e.target.closest('button,a,[role="button"],.opt,.chip')) window.SFX.play('click');
      }, true);
    },
  };
})();
