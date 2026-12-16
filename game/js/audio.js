// Tiny WebAudio sound effects for Neon Bazaar. No audio files needed.
var nbAudio = {
  ctx: null,
  muted: false,
  ensure: function () {
    if (!this.ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  tone: function (freq, delay, length, type, volume) {
    if (this.muted) return;
    var ctx = this.ensure();
    if (!ctx) return;
    var start = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume || 0.12, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.02);
  },
  found: function () {
    this.tone(880, 0, 0.16, "sine", 0.14);
    this.tone(1318, 0.09, 0.22, "sine", 0.12);
  },
  wrong: function () {
    this.tone(196, 0, 0.2, "square", 0.05);
    this.tone(147, 0.08, 0.24, "square", 0.05);
  },
  hint: function () {
    this.tone(659, 0, 0.14, "triangle", 0.12);
    this.tone(988, 0.12, 0.2, "triangle", 0.12);
  },
  clear: function () {
    var notes = [523, 659, 784, 1046];
    for (var i = 0; i < notes.length; i++) this.tone(notes[i], i * 0.13, 0.3, "triangle", 0.13);
  },
  victory: function () {
    var notes = [523, 659, 784, 1046, 784, 1046, 1318];
    for (var i = 0; i < notes.length; i++) this.tone(notes[i], i * 0.16, 0.38, "triangle", 0.14);
  }
};
