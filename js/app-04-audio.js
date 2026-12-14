/* ==========================================================================
   BAGIAN D: SISTEM AUDIO WEB AUDIO API (MATI DEFAULT)
   ========================================================================== */
const SoundFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  },
  playTone(freq, type = "sine", duration = 0.12, delay = 0) {
    if (!APP_STATE.suaraAktif || (window.PREFS && PREFS.tenang)) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  },
  clickGloss() {
    this.playTone(880, "sine", 0.07, 0);
    this.playTone(1320, "triangle", 0.09, 0.04);
  },
  chatPing() {
    this.playTone(660, "triangle", 0.1, 0);
    this.playTone(990, "sine", 0.14, 0.08);
  },
  phoneBeep() {
    this.playTone(1046, "square", 0.06, 0);
  },
  dialupChirp() {
    this.playTone(520, "sine", 0.12, 0);
    this.playTone(780, "sine", 0.12, 0.12);
    this.playTone(1040, "triangle", 0.18, 0.24);
  }
};
