
export type AlarmSound = 'Digital Echo' | 'Harmonic Chime' | 'Space Pulse' | 'Mechanical Bell';

class SoundEngine {
  private ctx: AudioContext | null = null;

  private async init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  async play(type: AlarmSound) {
    await this.init();
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0.3, now);
    masterGain.connect(this.ctx.destination);

    switch (type) {
      case 'Digital Echo':
        this.synth(880, 'square', 0.0, 0.4, masterGain);
        this.synth(1320, 'square', 0.05, 0.5, masterGain);
        break;
      case 'Harmonic Chime':
        this.synth(523.25, 'triangle', 0.0, 1.2, masterGain);
        this.synth(659.25, 'triangle', 0.1, 1.1, masterGain);
        this.synth(783.99, 'triangle', 0.2, 1.0, masterGain);
        break;
      case 'Space Pulse':
        this.synth(440, 'sine', 0.0, 2.0, masterGain, true);
        break;
      case 'Mechanical Bell':
        this.synth(1200, 'sawtooth', 0.0, 0.2, masterGain);
        this.synth(1200, 'sawtooth', 0.1, 0.2, masterGain);
        break;
    }
  }

  private synth(freq: number, type: OscillatorType, delay: number, duration: number, output: AudioNode, sweep = false) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    if (sweep) {
        osc.frequency.exponentialRampToValueAtTime(freq / 3, this.ctx.currentTime + delay + duration);
    }
    g.gain.setValueAtTime(0.15, this.ctx.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + duration);
    osc.connect(g);
    g.connect(output);
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration);
  }
}

export const soundEngine = new SoundEngine();
