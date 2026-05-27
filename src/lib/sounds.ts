let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      return null;
    }
  }
  return ctx;
}

function beep(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.1, delay = 0) {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + duration);
}

export const sounds = {
  click: () => beep(660, 0.08, "square", 0.05),
  add: () => {
    beep(440, 0.1, "triangle", 0.08);
    beep(660, 0.12, "triangle", 0.08, 0.06);
  },
  levelUp: () => {
    beep(523, 0.15, "sawtooth", 0.1);
    beep(659, 0.15, "sawtooth", 0.1, 0.12);
    beep(784, 0.18, "sawtooth", 0.1, 0.24);
    beep(1047, 0.3, "sawtooth", 0.1, 0.36);
  },
  achievement: () => {
    beep(880, 0.12, "sine", 0.1);
    beep(1320, 0.2, "sine", 0.1, 0.1);
  },
  boss: () => {
    beep(120, 0.3, "sawtooth", 0.15);
    beep(80, 0.4, "sawtooth", 0.15, 0.15);
  },
};