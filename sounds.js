window.AppSounds = {
  ctx: null,

  getContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  },

  playTone(freq, startTime, duration, type = "sine", volume = 0.25) {
    const ctx = this.getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  },

  playSuccess() {
    const now = this.getContext().currentTime;
    this.playTone(587.33, now, 0.14, "triangle", 0.25);        // Ре
    this.playTone(880.00, now + 0.11, 0.24, "triangle", 0.25); // Ля
  },

  playError() {
    const now = this.getContext().currentTime;
    this.playTone(330.00, now, 0.16, "sawtooth", 0.18);        // Ми
    this.playTone(246.94, now + 0.13, 0.26, "sawtooth", 0.18); // Си
  }
};
