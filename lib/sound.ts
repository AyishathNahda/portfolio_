// Frequency contours in Hz, duration in seconds. No sampled audio.
const sounds = {
  wake: [330, 660, 0.32],
  chirp: [830, 1175, 0.13],
  hover: [600, 760, 0.075],
  select: [493, 370, 0.15],
  paper: [210, 760, 0.11],
  key: [190, 68, 0.07],
  meow: [810, 420, 0.46],
  power: [220, 440, 0.19],
  flight: [170, 420, 0.65],
  land: [587, 880, 0.28],
  startup: [330, 990, 0.45],
  folder: [784, 988, 0.16],
  sleepy: [390, 180, 0.36],
  giggle: [780, 1250, 0.11],
  confirm: [523, 784, 0.23],
  award: [523, 1046, 0.56],
} as const;
type Cue = keyof typeof sounds;
let ctx: AudioContext | undefined;
let enabled = false;
let last = -Infinity;
const active = new Set<OscillatorNode>();
function stop() {
  for (const tone of active) tone.stop();
  active.clear();
}
export function muteHidden() {
  if (document.hidden) {
    stop();
    void ctx?.suspend().catch(() => {});
  }
}
export function soundOn(value: boolean) {
  enabled = value;
  if (!value) {
    hello?.pause();
    if (hello) hello.currentTime = 0;
    garden(false);
    stop();
    return;
  }
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume().catch(() => {});
  } catch {
    enabled = false;
  }
}
export function cue(key: Cue) {
  if (hello && !hello.paused) return;
  if (!enabled || !ctx || document.hidden || ctx.state !== "running") return;
  const now = ctx.currentTime;
  if (key === "hover" && (now - last < 0.18 || active.size)) return;
  if (active.size >= 2) stop();
  last = now;
  const [from, to, length] = sounds[key];
  const osc = ctx.createOscillator(),
    amp = ctx.createGain();
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(to, now + length * 0.78);
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(
    key === "hover" ? 0.012 : 0.043,
    now + length * 0.18,
  );
  amp.gain.exponentialRampToValueAtTime(0.0001, now + length);
  osc.connect(amp).connect(ctx.destination);
  active.add(osc);
  osc.onended = () => {
    active.delete(osc);
    amp.disconnect();
    osc.disconnect();
  };
  osc.start(now);
  osc.stop(now + length);
}
// Soft filtered noise and occasional bird calls, generated entirely on device.
let breeze: AudioBufferSourceNode | undefined;
let birds: number | undefined;
export function garden(on: boolean) {
  window.clearInterval(birds);
  breeze?.stop();
  breeze = undefined;
  if (!on || !ctx || !enabled) return;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < channel.length; i++)
    channel[i] =
      (Math.random() * 2 - 1) *
      (0.6 + 0.2 * Math.sin((i / channel.length) * Math.PI * 2));
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 680;
  const gain = ctx.createGain();
  gain.gain.value = 0.068;
  breeze = ctx.createBufferSource();
  breeze.buffer = buffer;
  breeze.loop = true;
  breeze.connect(filter).connect(gain).connect(ctx.destination);
  breeze.start();
  birds = window.setInterval(() => {
    if (
      !document.hidden &&
      !document.documentElement.classList.contains("dark")
    )
      cue("chirp");
  }, 9400);
}

// The intro clip is generated locally from pitched tones and vowel resonances.
// Let the media element enforce autoplay policy. Retry only on a real gesture.
let hello: HTMLAudioElement | undefined;
let greeted = false;
export function prepareHello() {
  if (!hello) {
    hello = new Audio("/byte-hello.wav");
    hello.volume = 0.48;
    hello.preload = "auto";
  }
}
export function greet(onPlay: () => void) {
  if (greeted || document.hidden) return;
  try {
    if (sessionStorage.getItem("byte-greeted")) return;
  } catch {}
  prepareHello();
  const clip = hello!;
  if (!clip.paused) return;
  void clip
    .play()
    .then(() => {
      greeted = true;
      try {
        sessionStorage.setItem("byte-greeted", "1");
      } catch {}
      stop();
      onPlay();
    })
    .catch(() => {});
}
