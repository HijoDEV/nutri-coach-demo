// Petits sons d'interface, synthétisés (Web Audio) : aucun fichier à charger.
let ctx = null, on = true
export const setSfx = (v) => { on = v }
const ac = () => {
  if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C() }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}
function tone(f1, f2, dur, { type = 'sine', vol = 0.07, at = 0 } = {}) {
  const c = ac(); if (!c) return
  const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain()
  o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur)
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02)
}
function swish(dur = 0.28, vol = 0.05) {
  const c = ac(); if (!c) return
  const t = c.currentTime, n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0)
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / n) * Math.PI)
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain()
  s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(3200, t + dur)
  g.gain.value = vol; s.connect(f).connect(g).connect(c.destination); s.start(t)
}
export const sfx = {
  select: () => on && (tone(620, 930, 0.09, { type: 'triangle', vol: 0.09 }), tone(930, 1240, 0.12, { vol: 0.05, at: 0.06 })),
  toggle: () => on && tone(540, 700, 0.07, { type: 'triangle', vol: 0.07 }),
  untoggle: () => on && tone(600, 420, 0.07, { type: 'triangle', vol: 0.06 }),
  tick: () => on && tone(1400, 1400, 0.025, { type: 'square', vol: 0.02 }),
  next: () => on && swish(),
  back: () => on && tone(500, 330, 0.12, { vol: 0.05 }),
  error: () => on && (tone(300, 260, 0.1, { type: 'triangle', vol: 0.07 }), tone(300, 240, 0.12, { type: 'triangle', vol: 0.06, at: 0.11 })),
  success: () => on && [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.22, { type: 'triangle', vol: 0.07, at: i * 0.08 })),
}
