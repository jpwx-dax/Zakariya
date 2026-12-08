// Tiny synthesised sound effects for the home page (no audio files to load).
let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let muted = false;
let lastThud = 0;

try {
  muted = typeof window !== "undefined" && localStorage.getItem("muted") === "1";
} catch {}

export const isMuted = () => muted;
export const setMuted = (m: boolean) => {
  muted = m;
  try {
    localStorage.setItem("muted", m ? "1" : "0");
  } catch {}
};

// Browsers only allow sound after a tap or click, so call this from one.
export const unlock = () => {
  if (muted) return;
  try {
    if (!ctx) {
      ctx = new AudioContext();
      noise = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state !== "running") void ctx.resume();
  } catch {}
};

const ready = () => (!muted && ctx && ctx.state === "running" ? ctx : null);

function tone(type: OscillatorType, from: number, to: number, vol: number, len: number) {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + len);
}

export const pop = () => tone("sine", 320, 760, 0.16, 0.09);

export function whoosh(speed: number) {
  const c = ready();
  if (!c || !noise) return;
  const k = Math.min(1, speed / 35);
  const t = c.currentTime;
  const len = 0.2 + k * 0.2;
  const s = c.createBufferSource();
  const f = c.createBiquadFilter();
  const g = c.createGain();
  s.buffer = noise;
  f.type = "bandpass";
  f.Q.value = 1.2;
  f.frequency.setValueAtTime(400, t);
  f.frequency.exponentialRampToValueAtTime(1200 + k * 1800, t + len * 0.4);
  f.frequency.exponentialRampToValueAtTime(300, t + len);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.15 + k * 0.3, t + len * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(f).connect(g).connect(c.destination);
  s.start(t);
  s.stop(t + len);
}

// Letters bounce higher and brighter, cards land lower.
export function thud(speed: number, letter: boolean) {
  const now = performance.now();
  if (speed < 3 || now - lastThud < 45) return;
  lastThud = now;
  const vol = Math.min(0.4, speed * 0.018);
  const p = 0.85 + Math.random() * 0.3;
  if (letter) tone("triangle", 420 * p, 170 * p, vol * 0.8, 0.13);
  else tone("sine", 190 * p, 55 * p, vol, 0.17);
}
