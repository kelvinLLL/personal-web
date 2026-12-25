/** Nearly silent; an exponential fade cannot end at zero. */
const FADED = 0.001;

/**
 * Quiet oscillator blips with a mute button.
 * @param {Record<string, Blip | ((...args) => Blip)>} blips by name; a function builds the blip from play()'s arguments
 * @param {{ volume?: number }} [options]
 * @typedef {{ from: number, to?: number, seconds: number, wave?: OscillatorType, volume?: number }} Blip frequencies in Hz
 */
export function createSound(blips, { volume: usualVolume = 0.08 } = {}) {
  let context = null;
  let isMuted = false;
  const unlock = () => (context ??= new AudioContext());

  return {
    /** Browsers only allow audio after a press: call this from a click handler when the first blip comes later. */
    unlock,
    /** Names without a blip stay silent. */
    play(name, ...args) {
      const blip = typeof blips[name] === 'function' ? blips[name](...args) : blips[name];
      if (isMuted || !blip) return;
      const { from, to = from, seconds, wave = 'sine', volume = usualVolume } = blip;
      const { currentTime: now, destination } = unlock();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = wave;
      oscillator.frequency.setValueAtTime(from, now);
      oscillator.frequency.linearRampToValueAtTime(to, now + seconds);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(FADED, now + seconds);
      oscillator.connect(gain).connect(destination);
      oscillator.start(now);
      oscillator.stop(now + seconds);
    },
    bindMuteButton(button) {
      button.addEventListener('click', () => {
        isMuted = !isMuted;
        button.textContent = `声音：${isMuted ? '关' : '开'}`;
      });
    },
  };
}
