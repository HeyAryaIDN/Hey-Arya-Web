/**
 * Optional interaction sounds (gear rotation + button click).
 *
 * Implemented with the Web Audio API so the gear sound can stay in sync with
 * rotation speed:
 *  - one looping source for the gear (never overlapping instances),
 *  - playbackRate follows angular speed (faster rotation → faster + higher sound),
 *  - gain fades out and the source stops as soon as rotation ends,
 *  - no AudioContext is created before a real user gesture.
 *
 * Every function fails silently if audio is unsupported or an asset is missing.
 */
import { site } from '../data/site';

const SOUND_URLS = site.sound;

let ctx = null;
let masterGain = null;
const buffers = {};
const loading = {};

let gearSource = null;
let gearGain = null;
let gearWanted = false;
let gearRate = 1;

let clickSource = null;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    try {
      ctx = new AudioCtor();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.9;
      masterGain.connect(ctx.destination);
    } catch {
      ctx = null;
      masterGain = null;
      return null;
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function loadBuffer(name) {
  if (buffers[name]) return Promise.resolve(buffers[name]);
  if (loading[name]) return loading[name];

  const context = ensureContext();
  const url = SOUND_URLS[name];
  if (!context || !url) return Promise.resolve(null);

  loading[name] = fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error(`Sound asset unavailable (${response.status})`);
      return response.arrayBuffer();
    })
    .then((data) => context.decodeAudioData(data))
    .then((buffer) => {
      buffers[name] = buffer;
      return buffer;
    })
    .catch(() => {
      loading[name] = null;
      return null;
    });

  return loading[name];
}

/** Create/resume the audio context and preload both sounds. Call from a gesture. */
export async function prepareAudio() {
  const context = ensureContext();
  if (!context) return;
  await Promise.all([loadBuffer('gear'), loadBuffer('click')]);
}

function fireClick(buffer) {
  if (!ctx || !buffer) return;

  // Keep a single click instance alive: stop the previous one first.
  if (clickSource) {
    try {
      clickSource.stop();
    } catch {
      /* already stopped */
    }
    clickSource = null;
  }

  try {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = 0.34;
    source.connect(gain).connect(masterGain);
    source.onended = () => {
      try {
        gain.disconnect();
      } catch {
        /* noop */
      }
      if (clickSource === source) clickSource = null;
    };
    source.start();
    clickSource = source;
  } catch {
    /* audio failure must never break the UI */
  }
}

/** Play the short click sound. Loads lazily if needed. */
export function playClickSound() {
  ensureContext();
  if (buffers.click) {
    fireClick(buffers.click);
    return;
  }
  loadBuffer('click').then((buffer) => {
    if (buffer) fireClick(buffer);
  });
}

function syncGearSource() {
  if (!gearWanted || !ctx || !buffers.gear) return;

  if (!gearSource) {
    try {
      const source = ctx.createBufferSource();
      source.buffer = buffers.gear;
      source.loop = true;
      source.playbackRate.value = clamp(gearRate, 0.55, 2.4);

      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.4, now + 0.06);

      source.connect(gain).connect(masterGain);
      source.onended = () => {
        try {
          gain.disconnect();
        } catch {
          /* noop */
        }
      };
      source.start();
      gearSource = source;
      gearGain = gain;
    } catch {
      gearSource = null;
      gearGain = null;
    }
  } else {
    updateGearRate(gearRate);
  }
}

function updateGearRate(rate) {
  if (!ctx || !gearSource) return;
  const now = ctx.currentTime;
  try {
    gearSource.playbackRate.setTargetAtTime(clamp(rate, 0.55, 2.4), now, 0.04);
  } catch {
    try {
      gearSource.playbackRate.value = clamp(rate, 0.55, 2.4);
    } catch {
      /* noop */
    }
  }
}

/** Start (or update) the single looping gear sound. `rate` 1 ≈ normal speed. */
export function gearSoundStart(rate = 1) {
  gearWanted = true;
  gearRate = clamp(rate, 0.55, 2.4);
  const context = ensureContext();
  if (!context) return;

  if (buffers.gear) {
    syncGearSource();
  } else {
    loadBuffer('gear').then((buffer) => {
      if (buffer) syncGearSource();
    });
  }
}

/** Change the gear sound speed while rotating. */
export function gearSoundUpdate(rate = 1) {
  gearRate = clamp(rate, 0.55, 2.4);
  updateGearRate(gearRate);
}

/** Fade out and stop the gear sound immediately when rotation ends. */
export function gearSoundStop() {
  gearWanted = false;
  if (!ctx || !gearSource) return;

  const source = gearSource;
  const gain = gearGain;
  gearSource = null;
  gearGain = null;

  const now = ctx.currentTime;
  try {
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0.0001, now, 0.025);
  } catch {
    /* noop */
  }
  window.setTimeout(() => {
    try {
      source.stop();
    } catch {
      /* already stopped */
    }
    try {
      gain.disconnect();
    } catch {
      /* noop */
    }
  }, 110);
}

/** Stop everything and suspend the context (used when sound is switched off). */
export function stopAllSounds() {
  gearWanted = false;
  gearSoundStop();
  if (clickSource) {
    try {
      clickSource.stop();
    } catch {
      /* noop */
    }
    clickSource = null;
  }
  if (ctx && ctx.state === 'running') {
    ctx.suspend().catch(() => {});
  }
}
