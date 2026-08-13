/**
 * Offline Web Audio API Synthesizers for Emergency Siren & Whistle
 * Zero network dependencies - pure oscillator sound generation
 */

let audioCtx: AudioContext | null = null;
let activeOscillator1: OscillatorNode | null = null;
let activeOscillator2: OscillatorNode | null = null;
let activeGainNode: GainNode | null = null;
let sirenTimer: number | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function stopEmergencySound() {
  if (sirenTimer !== null) {
    clearInterval(sirenTimer);
    sirenTimer = null;
  }
  if (activeOscillator1) {
    try { activeOscillator1.stop(); activeOscillator1.disconnect(); } catch { /* ignore */ }
    activeOscillator1 = null;
  }
  if (activeOscillator2) {
    try { activeOscillator2.stop(); activeOscillator2.disconnect(); } catch { /* ignore */ }
    activeOscillator2 = null;
  }
  if (activeGainNode) {
    try { activeGainNode.disconnect(); } catch { /* ignore */ }
    activeGainNode = null;
  }
}

export function playEmergencySiren(type: 'siren' | 'whistle' = 'siren'): boolean {
  stopEmergencySound();

  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    activeGainNode = ctx.createGain();
    activeGainNode.gain.setValueAtTime(0.3, now);
    activeGainNode.connect(ctx.destination);

    if (type === 'whistle') {
      // High pitched piercing whistle (2800 Hz)
      activeOscillator1 = ctx.createOscillator();
      activeOscillator1.type = 'sine';
      activeOscillator1.frequency.setValueAtTime(2800, now);
      activeOscillator1.connect(activeGainNode);
      activeOscillator1.start();
      return true;
    }

    // Two-tone alternating siren (Police/Ambulance style)
    activeOscillator1 = ctx.createOscillator();
    activeOscillator1.type = 'sawtooth';
    activeOscillator1.frequency.setValueAtTime(600, now);
    activeOscillator1.connect(activeGainNode);
    activeOscillator1.start();

    let highPitch = false;
    sirenTimer = window.setInterval(() => {
      if (!activeOscillator1 || !audioCtx) return;
      highPitch = !highPitch;
      const freq = highPitch ? 950 : 650;
      activeOscillator1.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.05);
    }, 400);

    return true;
  } catch (err) {
    console.error('Audio Context Error:', err);
    return false;
  }
}
