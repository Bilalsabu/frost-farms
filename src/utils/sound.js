let sharedAudioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Synthesizes an airy, studio-smooth "whooosh" + soft package pop using Web Audio API.
 */
export function playWhooshSound({ pitchShift = 1, muted = false } = {}) {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.52;

    // 1. Warm pink-filtered noise buffer for silky whoosh air movement
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.08) * 2.1;
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = buffer;

    // Bandpass sweep creates the signature rushing whoosh curve
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.5, now);
    filter.frequency.setValueAtTime(210 * pitchShift, now);
    filter.frequency.exponentialRampToValueAtTime(1450 * pitchShift, now + 0.16);
    filter.frequency.exponentialRampToValueAtTime(240 * pitchShift, now + duration);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.24, now + 0.14);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noiseSrc.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    noiseSrc.start(now);
    noiseSrc.stop(now + duration);

    // 2. Subtle sub-air suction curve into the package
    const airOsc = ctx.createOscillator();
    airOsc.type = 'sine';
    airOsc.frequency.setValueAtTime(230 * pitchShift, now);
    airOsc.frequency.exponentialRampToValueAtTime(82 * pitchShift, now + 0.34);

    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(0.001, now);
    airGain.gain.linearRampToValueAtTime(0.055, now + 0.08);
    airGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    airOsc.connect(airGain);
    airGain.connect(ctx.destination);
    airOsc.start(now);
    airOsc.stop(now + 0.37);

    // 3. Soft pop harmonic when new fruit pieces scatter outward
    const popOsc = ctx.createOscillator();
    popOsc.type = 'triangle';
    popOsc.frequency.setValueAtTime(340 * pitchShift, now + 0.24);
    popOsc.frequency.exponentialRampToValueAtTime(620 * pitchShift, now + 0.32);

    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(0.0001, now + 0.23);
    popGain.gain.linearRampToValueAtTime(0.035, now + 0.26);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now + 0.23);
    popOsc.stop(now + 0.37);
  } catch {
    // Ignore Web Audio errors on restricted devices
  }
}

