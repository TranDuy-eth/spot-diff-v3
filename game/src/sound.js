/** Small Web Audio cues, unlocked by the first real keyboard or pointer gesture. */
export function createSoundPalette() {
  let audio;
  let muted = false;

  function unlock() {
    if (muted || !window.AudioContext) return;
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  }

  function note({ frequency, type = 'sine', offset = 0, duration = .21, volume = .085, glide }) {
    if (muted || audio?.state !== 'running') return;
    const start = audio.currentTime + offset;
    const oscillator = audio.createOscillator();
    const envelope = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (glide) oscillator.frequency.exponentialRampToValueAtTime(glide, start + duration);
    envelope.gain.setValueAtTime(.0001, start);
    envelope.gain.exponentialRampToValueAtTime(volume, start + .014);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(envelope);
    envelope.connect(audio.destination);
    oscillator.onended = () => envelope.disconnect();
    oscillator.start(start);
    oscillator.stop(start + duration + .01);
  }

  function play(cue, streak = 0) {
    if (cue === 'find') {
      const root = 392 * 2 ** (Math.min(12, Math.max(0, streak - 1)) / 12);
      note({ frequency: root, type: 'triangle' });
      note({ frequency: root * 1.5, offset: .085, duration: .28, volume: .07 });
    } else if (cue === 'miss' || cue === 'expired') {
      note({ frequency: 132, glide: 53, type: 'triangle', duration: .23, volume: .13 });
    } else if (cue === 'hint') {
      note({ frequency: 698, offset: .015, duration: .24 });
      note({ frequency: 1047, offset: .14, duration: .32, volume: .055 });
    } else if (cue === 'shutter') {
      audio?.resume().then(() => {
        note({ frequency: 190, glide: 65, duration: .045, type: 'square', volume: .036 });
        note({ frequency: 520, glide: 160, offset: .048, duration: .036, volume: .057 });
      }).catch(() => {});
    } else if (cue === 'tick') {
      note({ frequency: 493, duration: .075, type: 'triangle', volume: .045 });
    } else if (cue === 'clear') {
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
        note({ frequency, offset: index * .1, duration: .33, type: 'triangle', volume: .066 });
      });
      note({ frequency: 261.63, offset: .3, duration: .59, volume: .075 });
    }
  }

  function toggleMute() {
    muted = !muted;
    if (!muted) unlock();
    return muted;
  }
  return { unlock, play, toggleMute };
}
