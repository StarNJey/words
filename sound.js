/* 소리: 모두 그 자리에서 만드는 합성음 ('제이와 우주', '우리 몸이 궁금해'의 소리 장치를 가져와 씀) */
(function () {
'use strict';
const R = Math.random, rr = (a, b) => a + R() * (b - a);
/* ---------- 소리 (모두 합성음, 파일 없음) ---------- */
let AC = null, master = null, bus = null, amb = {}, vol = 0.9;
let gest = false; addEventListener('pointerdown', () => { gest = true; }, { capture: true }); addEventListener('keydown', () => { gest = true; }, { capture: true });
/* 다른 앱에 다녀오거나 전화가 오면 소리 시계가 멈춘다. 멈춘 시계에 소리를 예약하면 다시 켜질 때 한꺼번에 터져 나온다.
   그래서 멈춰 있는 동안(lost)에는 새 소리를 만들지 않고, 다시 켜지면 남은 소리를 버린 뒤(flush) gen 을 올려 듣던 말을 그 문장부터 다시 하게 한다 */
const now = () => performance.now(), IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
let gen = 0, lost = false, lostAt = 0, ran = false, born = 0, lt = -1, still = 0, tryT = 0, fresh = false, hidAt = 0;
const quiet = (p) => { if (p && p.catch) p.catch(() => {}); };
function ac() { if (!AC && !gest && !window.__AC) return null; if (!AC) { try { AC = window.__AC || new (window.AudioContext || window.webkitAudioContext)(); born = now(); ran = false; lt = -1; still = 0; master = AC.createGain(); master.gain.value = vol; master.connect(AC.destination); bus = AC.createGain(); bus.connect(master); AC.onstatechange = () => beat(); } catch (_) { AC = null; } } if (AC && AC.state !== 'running' && AC.state !== 'closed' && !document.hidden) quiet(AC.resume()); return AC; }
const live = () => !!AC && !lost && !document.hidden && (AC.state === 'running' || !ran && now() - born < 1500);
const flush = () => { try { bus.disconnect(); } catch (_) {} bus = AC.createGain(); bus.connect(master); };
/* 0.25초마다 소리 시계가 정말 가고 있는지 본다. 켜져 있다고 하면서 멈춰 있는 경우도 있다 */
function beat() {
  if (!AC || document.hidden) return; const run = AC.state === 'running', t = AC.currentTime, mv = t !== lt; lt = t;
  if (run && mv) { still = 0; ran = true; if (lost) { lost = false; flush(); gen++; } return; }
  if (!ran || run && ++still < 4) return; if (!lost) { lost = true; lostAt = now(); }
  if (now() - tryT > 1200) { tryT = now(); try { if (run) AC.suspend().then(() => AC.resume()).catch(() => {}); else quiet(AC.resume()); } catch (_) {} }
}
setInterval(beat, 250);
/* 되살아나지 않으면 소리 장치를 새로 만든다. 아이폰은 손가락을 뗄 때만 만들 수 있다 */
function rebuild() { const old = AC, k0 = Object.keys(amb).map((k) => [k, amb[k].w]); for (const k in amb) try { amb[k].stop(); } catch (_) {} amb = {}; AC = null; window.__AC = null; try { old.onstatechange = null; quiet(old.close()); } catch (_) {} lost = fresh = false; if (!ac()) return; gen++; for (const [k, v] of k0) ambient(k, true, v); }
function touch(e) { if (!ac() || e.type === 'pointerdown') return; if (ran && (lost && now() - lostAt > 900 || fresh && !(window.SND.busy && window.SND.busy()))) rebuild(); }
/* 아이폰은 누를 때가 아니라 뗄 때 소리를 켤 수 있다. 전화나 다른 앱에 다녀온 뒤에도 다시 켠다 */
for (const k of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(k, touch, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (!AC) return; if (document.hidden) { hidAt = now(); if (ran) lost = true; try { quiet(AC.suspend()); } catch (_) {} } else { lostAt = now(); lt = AC.currentTime; still = 0; if (IOS && now() - hidAt > 800) fresh = true; tryT = now(); try { quiet(AC.resume()); } catch (_) {} } });
addEventListener('pageshow', () => beat());
let noiseBuf = null;
function noise() { if (noiseBuf) return noiseBuf; const n = AC.sampleRate * 2; noiseBuf = AC.createBuffer(1, n, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; }
function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function tone(f, t, a, peak, d, type, f2) { if (!live()) return; const o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d); env(g, t, a, peak, d); o.connect(g); g.connect(bus); o.start(t); o.stop(t + a + d + 0.05); }
function hiss(t, a, peak, d, ftype, f, f2, q) { if (!live()) return; const s = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noise(); fl.type = ftype || 'bandpass'; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + d); fl.Q.value = q || 1; env(g, t, a, peak, d); s.connect(fl); fl.connect(g); g.connect(bus); s.start(t, Math.random()); s.stop(t + a + d + 0.05); }
/* 떨리는 소리(트림, 방귀, 꼬르륵, 목소리): 톱니파를 목소리 통로처럼 거른다 */
function voice(t, d, f0, f1, peak, fq, q, wob) { if (!live()) return; const o = AC.createOscillator(), fl = AC.createBiquadFilter(), f2 = AC.createBiquadFilter(), g = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + d); l.frequency.value = wob || 13; lg.gain.value = f0 * 0.16; l.connect(lg); lg.connect(o.frequency); fl.type = 'lowpass'; fl.frequency.value = fq * 2.2; f2.type = 'peaking'; f2.frequency.value = fq; f2.gain.value = 10; f2.Q.value = q; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.04); g.gain.setValueAtTime(peak, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(fl); fl.connect(f2); f2.connect(g); g.connect(bus); o.start(t); l.start(t); o.stop(t + d + 0.05); l.stop(t + d + 0.05); }
/* 성대: '아' 소리. f 높이 */
function sing(f, d) { if (!ac() || !live()) return; const t = AC.currentTime + 0.02, o = AC.createOscillator(), g = AC.createGain(), v = AC.createOscillator(), vg = AC.createGain(); o.type = 'sawtooth'; o.frequency.value = f; v.frequency.value = 5.2; vg.gain.value = f * 0.012; v.connect(vg); vg.connect(o.frequency); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.07); g.gain.setValueAtTime(0.5, t + d - 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + d); for (const [F, Q, G] of [[760, 8, 1], [1180, 9, 0.6], [2650, 10, 0.22]]) { const b = AC.createBiquadFilter(), k = AC.createGain(); b.type = 'bandpass'; b.frequency.value = F; b.Q.value = Q; k.gain.value = G; o.connect(b); b.connect(k); k.connect(g); } g.connect(bus); o.start(t); v.start(t); o.stop(t + d + 0.05); v.stop(t + d + 0.05); }
const SFX = {
  chime: (t) => [660, 880, 1320].forEach((f, i) => tone(f, t + i * 0.08, 0.02, 0.08, 0.6)),
  pick: (t) => { tone(520, t, 0.01, 0.12, 0.12, 'triangle', 780); tone(1040, t + 0.07, 0.01, 0.06, 0.2); },
  thud: (t) => { tone(140, t, 0.005, 0.35, 0.18, 'sine', 60); hiss(t, 0.005, 0.12, 0.12, 'lowpass', 600); },
  whoosh: (t) => hiss(t, 0.3, 0.25, 0.7, 'bandpass', 300, 1800, 0.8),
  breath: (t) => { hiss(t, 0.6, 0.22, 1.2, 'bandpass', 500, 1200, 0.7); tone(220, t + 0.2, 0.5, 0.03, 1.2, 'sine', 330); },
  light: (t) => { [262, 330, 392, 523, 659, 784].forEach((f, i) => tone(f, t + i * 0.09, 0.4, 0.05, 2.6)); hiss(t, 0.8, 0.05, 2, 'highpass', 4000); },
  rumble: (t) => { tone(48, t, 0.6, 0.35, 2.4, 'sawtooth', 36); hiss(t, 0.5, 0.2, 2.2, 'lowpass', 200); },
  splash: (t) => hiss(t, 0.01, 0.2, 0.35, 'bandpass', 1800, 700, 0.6),
  pop: (t) => tone(880, t, 0.005, 0.1, 0.08, 'sine', 1400),
  heart: (t) => { tone(62, t, 0.01, 0.55, 0.16, 'sine', 42); hiss(t, 0.005, 0.10, 0.08, 'lowpass', 220); tone(74, t + 0.24, 0.01, 0.40, 0.13, 'sine', 50); hiss(t + 0.24, 0.005, 0.07, 0.06, 'lowpass', 260); },
  squish: (t) => { hiss(t, 0.02, 0.30, 0.16, 'bandpass', 420, 1300, 3); tone(170, t, 0.02, 0.10, 0.16, 'sine', 90); hiss(t + 0.12, 0.02, 0.16, 0.14, 'bandpass', 1100, 380, 3); },
  gulp: (t) => { tone(260, t, 0.03, 0.30, 0.16, 'sine', 90); tone(120, t + 0.20, 0.03, 0.34, 0.22, 'sine', 210); hiss(t + 0.1, 0.02, 0.08, 0.2, 'lowpass', 500); },
  crunch: (t) => { for (let i = 0; i < 6; i++) hiss(t + i * 0.028 + Math.random() * 0.012, 0.003, 0.30, 0.045, 'bandpass', 1400 + Math.random() * 1800, 700, 1.6); tone(120, t, 0.004, 0.2, 0.09, 'triangle', 70); },
  scrub: (t) => hiss(t, 0.03, 0.13, 0.09, 'bandpass', 2900, 3900, 1.2),
  bubble: (t) => { for (let i = 0; i < 3; i++) tone(rr(300, 520), t + i * 0.07, 0.01, 0.09, 0.07, 'sine', rr(700, 1200)); },
  drop: (t) => tone(620, t, 0.005, 0.16, 0.12, 'sine', 1500),
  burp: (t) => voice(t, 0.75, 92, 62, 0.42, 420, 2.2),
  fart: (t) => voice(t, 0.62, 74, 118, 0.42, 300, 1.2, 26),
  growl: (t) => voice(t, 1.1, 58, 80, 0.26, 240, 2, 7),
  cough: (t) => { hiss(t, 0.008, 0.75, 0.13, 'bandpass', 900, 500, 0.7); tone(190, t, 0.006, 0.36, 0.12, 'sawtooth', 110); hiss(t + 0.26, 0.008, 0.9, 0.28, 'bandpass', 1000, 380, 0.6); tone(170, t + 0.26, 0.006, 0.42, 0.18, 'sawtooth', 90); },
  inhale: (t) => hiss(t, 1.2, 0.30, 0.3, 'bandpass', 500, 1900, 0.9),
  plop: (t) => { tone(200, t, 0.006, 0.42, 0.10, 'sine', 640); hiss(t + 0.03, 0.006, 0.34, 0.3, 'bandpass', 1300, 600, 0.7); for (let i = 0; i < 4; i++) tone(rr(500, 900), t + 0.16 + i * 0.07, 0.008, 0.07, 0.07, 'sine', rr(1000, 1700)); },
  flush: (t) => { hiss(t, 0.35, 0.42, 2.4, 'bandpass', 900, 320, 0.5); hiss(t + 0.3, 0.6, 0.22, 2.2, 'lowpass', 600, 200); for (let i = 0; i < 9; i++) tone(rr(180, 420), t + 1.6 + i * 0.12, 0.02, 0.09, 0.1, 'sine', rr(420, 700)); },
  shrink: (t) => { tone(1100, t, 0.03, 0.16, 0.9, 'triangle', 160); tone(1650, t + 0.05, 0.03, 0.07, 0.9, 'sine', 240); },
  growup: (t) => { tone(180, t, 0.03, 0.18, 0.9, 'triangle', 1100); tone(270, t + 0.05, 0.03, 0.07, 0.9, 'sine', 1650); },
  key: (t) => { tone(1250, t, 0.004, 0.13, 0.08, 'triangle'); tone(1680, t + 0.09, 0.004, 0.13, 0.22, 'triangle'); },
  spark: (t) => { for (let i = 0; i < 5; i++) tone(rr(1300, 3200), t + i * 0.035, 0.004, 0.05, 0.08); },
  fan: (t) => { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { tone(f, t + i * 0.13, 0.01, 0.13, 0.32, 'triangle'); tone(f / 2, t + i * 0.13, 0.01, 0.07, 0.32, 'sine'); }); },
  tick: (t) => tone(980, t, 0.004, 0.08, 0.06, 'triangle'),
  whistle: (t) => { for (const [d, l] of [[0, 0.22], [0.32, 0.5]]) for (const f of [622, 784, 932]) tone(f, t + d, 0.04, 0.07, l, 'triangle', f * 1.01); for (let i = 0; i < 6; i++) hiss(t + 0.9 + i * 0.16, 0.01, 0.16, 0.1, 'bandpass', 900, 500, 0.8); },
  curtain: (t) => { hiss(t, 0.2, 0.16, 0.6, 'bandpass', 500, 1500, 0.7); [523, 659, 784].forEach((f, i) => tone(f, t + 0.25 + i * 0.09, 0.01, 0.09, 0.35, 'triangle')); },
  no: (t) => { tone(330, t, 0.01, 0.10, 0.14, 'triangle', 262); tone(262, t + 0.16, 0.01, 0.09, 0.2, 'triangle', 220); },
  star: (t) => [988, 1319, 1568].forEach((f, i) => tone(f, t + i * 0.07, 0.006, 0.09, 0.3, 'triangle')),
  wow: (t) => { tone(392, t, 0.02, 0.10, 0.2, 'triangle', 523); tone(523, t + 0.14, 0.02, 0.10, 0.3, 'triangle', 784); },
};
function sfx(k, delay) { if (!ac() || !SFX[k] || !live()) return; try { SFX[k](AC.currentTime + (delay || 0)); } catch (_) {} }
/* 바탕 소리: 'water' 'wind' 'birds' 'night' 'fire' 'crowd' */
const AMB = {
  water: () => { const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noise(); s.loop = true; f.type = 'lowpass'; f.frequency.value = 520; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(master); s.start(); return { g, stop: () => s.stop(), v: 0.12 }; },
  wind: () => { const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain(); s.buffer = noise(); s.loop = true; f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = 0.6; l.frequency.value = 0.13; lg.gain.value = 220; l.connect(lg); lg.connect(f.frequency); g.gain.value = 0; s.connect(f); f.connect(g); g.connect(master); s.start(); l.start(); return { g, stop: () => { s.stop(); l.stop(); }, v: 0.1 }; },
  rain: () => { const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noise(); s.loop = true; f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.4; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(master); s.start(); return { g, stop: () => s.stop(), v: 0.16 }; },
  /* 몸속: 낮게 웅웅거리는 소리와 물 흐르는 소리 */
  body: () => { const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain(); s.buffer = noise(); s.loop = true; f.type = 'lowpass'; f.frequency.value = 190; f.Q.value = 2; l.frequency.value = 0.18; lg.gain.value = 70; l.connect(lg); lg.connect(f.frequency); g.gain.value = 0; s.connect(f); f.connect(g); g.connect(master); s.start(); l.start(); return { g, stop: () => { s.stop(); l.stop(); }, v: 0.22 }; },
  /* 배경 음악: 느린 다섯 음 가락을 그때그때 지어낸다. 제니가 말할 때는 작아진다 */
  music: () => { const g = AC.createGain(); g.gain.value = 0; g.connect(master); let on = true, i = 0; const SC = [0, 2, 4, 7, 9, 12, 14, 16], CH = [[0, 7, 16], [-3, 4, 12], [5, 9, 12], [-5, 7, 11]], F = (n) => 261.63 * Math.pow(2, n / 12), pl = (f, t, v, d, ty) => { const o = AC.createOscillator(), e = AC.createGain(); o.type = ty || 'sine'; o.frequency.value = f; e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(v, t + 0.012); e.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(e); e.connect(g); o.start(t); o.stop(t + d + 0.05); }; let nx = 0;
    const tick = () => { if (!on) return; if (live()) { if (nx < AC.currentTime) nx = AC.currentTime + 0.05; while (nx < AC.currentTime + 0.5) { const b = i % 8, c = CH[Math.floor(i / 8) % 4]; if (b === 0) for (const n of c) pl(F(n - 12), nx, 0.16, 3.2, 'triangle'); if (b % 2 === 0 ? R() < 0.72 : R() < 0.28) { const n = SC[Math.floor(R() * SC.length)]; pl(F(n + 12), nx, 0.20, 1.1); pl(F(n + 24), nx, 0.05, 0.5); } nx += 0.36; i++; } } setTimeout(tick, 180); }; tick(); return { g, stop: () => { on = false; }, v: 0.34 }; },
};
function ambient(k, on, vol) {
  if (!ac()) return; const cur = amb[k];
  if (on && !cur && AMB[k]) { const a = AMB[k](); a.w = vol || a.v; a.g.gain.linearRampToValueAtTime(a.w, AC.currentTime + 1.5); amb[k] = a; }
  else if (on && cur) { cur.w = vol || cur.v; if (live()) cur.g.gain.linearRampToValueAtTime(cur.w, AC.currentTime + 1); }
  else if (!on && cur) { cur.g.gain.linearRampToValueAtTime(0.0001, AC.currentTime + 1.2); setTimeout(() => { try { cur.stop(); } catch (_) {} }, 1400); delete amb[k]; }
}


window.SND = { live, sing, duck(k) { const a = amb.music; if (a && AC && live()) { a.g.gain.cancelScheduledValues(AC.currentTime); a.g.gain.setTargetAtTime(a.w * (k ? 0.32 : 1), AC.currentTime, 0.3); } }, get gen() { return gen; }, out: () => (ac() ? bus : null), sfx, ambient, SFX, AMB, tone, hiss, get ac() { return AC; }, mute(v) { vol = v ? 0 : 0.9; ac(); if (master) master.gain.value = vol; } };
})();
