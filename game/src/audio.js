// Warm Words — little synthesized sounds, made with WebAudio alone.
//
// No sound files: every effect is a short oscillator phrase shaped by a
// gain envelope. The hotter the guess, the higher and brighter its chime;
// a win plays a rising arpeggio, a loss a low falling pair. The context is
// created lazily on the first user gesture, as browsers require.

let context = null;

function audioContext() {
  if (context === null) {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (Ctor === undefined) return null;
    context = new Ctor();
  }
  if (context.state === "suspended") void context.resume();
  return context;
}

function tone(ctx, { frequency, start, duration, type = "sine", volume = 0.16 }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  const t0 = ctx.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

/** A chime whose pitch climbs with the heat of the guess (ring 1 = top). */
export function playHeat(ring) {
  const ctx = audioContext();
  if (ctx === null) return;
  if (ring === 0) {
    tone(ctx, { frequency: 160, start: 0, duration: 0.22, type: "triangle", volume: 0.12 });
    return;
  }
  const base = 880 - (ring - 1) * 110; // ring 1: 880 Hz down to ring 5: 440 Hz
  tone(ctx, { frequency: base, start: 0, duration: 0.16 });
  tone(ctx, { frequency: base * 1.5, start: 0.07, duration: 0.2 });
}

/** Rising arpeggio for finding the secret word. */
export function playWin() {
  const ctx = audioContext();
  if (ctx === null) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((frequency, i) => {
    tone(ctx, { frequency, start: i * 0.09, duration: 0.3, volume: 0.15 });
  });
}

/** Two low falling tones when the guesses run out. */
export function playLose() {
  const ctx = audioContext();
  if (ctx === null) return;
  tone(ctx, { frequency: 220, start: 0, duration: 0.3, type: "triangle", volume: 0.13 });
  tone(ctx, { frequency: 155, start: 0.22, duration: 0.42, type: "triangle", volume: 0.13 });
}

/** A soft click for buttons. */
export function playClick() {
  const ctx = audioContext();
  if (ctx === null) return;
  tone(ctx, { frequency: 660, start: 0, duration: 0.07, volume: 0.07 });
}
