// Neon Bazaar game state, rendering, input and screenshot staging.
(function () {
  var canvas = document.getElementById("game-canvas");
  var ctx = canvas.getContext("2d");
  var state = {
    level: 0,
    found: {},
    foundCount: 0,
    score: 1000,
    levelStartScore: 1000,
    hints: 3,
    hintsUsed: 0,
    misses: 0,
    totalMisses: 0,
    seconds: 0,
    totalSeconds: 0,
    phase: "play", // play | clear | victory
    cursor: null, // panel-local {x, y}
    keyboardRing: { x: 310, y: 280 },
    usingKeyboard: false,
    particles: [],
    wrongMarks: [],
    shakeUntil: 0,
    shakeSide: 0,
    hintAt: null,
    hintUntil: 0,
    frozen: false,
    frozenTime: 1400,
    caption: "",
    bonusGiven: false,
    fireworks: []
  };
  function level() { return NB_LEVELS[state.level]; }
  function remaining() { return level().diffs.length - state.foundCount; }
  function fmtTime(total) {
    var m = Math.floor(total / 60);
    var s = Math.floor(total % 60);
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function grade() {
    var faults = state.totalMisses + state.hintsUsed * 2;
    if (faults === 0) return "A+";
    if (faults <= 4) return "A";
    if (faults <= 9) return "B";
    return "C";
  }
  function drawHud() {
    ctx.fillStyle = "#101024";
    ctx.fillRect(0, 0, 1280, 64);
    ctx.fillStyle = "#6d4aff";
    ctx.fillRect(0, 62, 1280, 3);
    nbGlowText(ctx, "NEON BAZAAR", 16, 24, 27, "#ff66cc", "left");
    nbText(ctx, "SPOT THE DIFFERENCE", 18, 50, 14, "#00ffd0", "left");
    // The remaining counter: the star of the HUD.
    nbFillRound(ctx, 392, 6, 496, 52, 14, "#1d1d42");
    ctx.strokeStyle = "#00ffd0";
    ctx.lineWidth = 3;
    nbRoundRect(ctx, 392, 6, 496, 52, 14);
    ctx.stroke();
    nbText(ctx, "REMAINING", 414, 33, 24, "#ffffff", "left");
    nbGlowText(ctx, String(remaining()), 590, 33, 38, remaining() === 0 ? "#3dff6e" : "#ffe14d");
    var total = level().diffs.length;
    for (var i = 0; i < total; i++) {
      var dx = 648 + i * 30;
      if (i < state.foundCount) {
        nbCircle(ctx, dx, 24, 10, "#3dff6e");
        nbText(ctx, "✓", dx, 25, 13, "#0b3d1a");
      } else {
        ctx.strokeStyle = "#ff66cc";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(dx, 24, 9, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    nbText(ctx, state.foundCount + " / " + total + " FOUND", 738, 48, 16, "#cfe8ff");
    // Timer, hint button, mute.
    nbText(ctx, "⏱ " + fmtTime(state.seconds), 928, 33, 25, "#ffffff", "left");
    nbFillRound(ctx, 1052, 10, 132, 44, 12, "#3d3200");
    ctx.strokeStyle = "#ffe14d";
    ctx.lineWidth = 3;
    nbRoundRect(ctx, 1052, 10, 132, 44, 12);
    ctx.stroke();
    nbText(ctx, "💡 HINT ×" + state.hints, 1118, 33, 19, "#ffe14d");
    nbText(ctx, nbAudio.muted ? "🔇" : "🔊", 1232, 33, 26, "#ffffff");
  }
  function drawBottomStrip() {
    ctx.fillStyle = "#101024";
    ctx.fillRect(0, 640, 1280, 80);
    ctx.fillStyle = "#6d4aff";
    ctx.fillRect(0, 640, 1280, 3);
    nbText(ctx, "LEVEL " + (state.level + 1) + " — " + level().name, 18, 668, 24, "#ffffff", "left");
    nbText(ctx, "SCENE " + (state.level + 1) + " OF 6", 18, 698, 16, "#9fd8ff", "left");
    if (state.caption) {
      nbGlowText(ctx, state.caption, 640, 680, 25, "#ffe14d");
    } else {
      nbText(ctx, "Find all 7 differences — click either picture!", 640, 680, 21, "#cfe8ff");
    }
    nbText(ctx, "SCORE " + state.score.toLocaleString("en-US"), 1262, 668, 24, "#3dff6e", "right");
    nbText(ctx, "MISSES " + state.misses, 1262, 698, 16, "#ff99bb", "right");
  }
  function drawPanel(side, time) {
    var ox = side === 0 ? NB_LEFT_X : NB_RIGHT_X;
    var shake = 0;
    if (!state.frozen && performance.now() < state.shakeUntil && state.shakeSide === side) {
      shake = Math.sin(performance.now() / 18) * 4;
    }
    ctx.save();
    nbRoundRect(ctx, ox, NB_PANEL_Y, NB_PANEL_W, NB_PANEL_H, 14);
    ctx.clip();
    ctx.translate(ox + shake, NB_PANEL_Y);
    nbDrawScene(ctx, state.level, side === 1, time);
    // Found markers on both pictures.
    var diffs = level().diffs;
    for (var i = 0; i < diffs.length; i++) {
      if (!state.found[i]) continue;
      ctx.save();
      ctx.shadowColor = "#3dff6e";
      ctx.shadowBlur = 14;
      nbRing(ctx, diffs[i].x, diffs[i].y, 31, "#3dff6e", 5);
      ctx.restore();
      nbRing(ctx, diffs[i].x, diffs[i].y, 36, "rgba(255,255,255,0.75)", 2);
      nbCircle(ctx, diffs[i].x + 24, diffs[i].y - 24, 11, "#3dff6e");
      nbText(ctx, "✓", diffs[i].x + 24, diffs[i].y - 23, 14, "#0b3d1a");
    }
    // Hint pulse around one unfound difference.
    if (state.hintAt && (state.frozen || performance.now() < state.hintUntil)) {
      var pulse = state.frozen ? 52 : 46 + Math.sin(performance.now() / 140) * 10;
      ctx.save();
      ctx.shadowColor = "#ffe14d";
      ctx.shadowBlur = 22;
      nbRing(ctx, state.hintAt.x, state.hintAt.y, pulse, "#ffe14d", 6);
      ctx.restore();
      nbRing(ctx, state.hintAt.x, state.hintAt.y, pulse + 12, "rgba(255,225,77,0.45)", 3);
    }
    // Wrong-click crosses.
    for (var w = 0; w < state.wrongMarks.length; w++) {
      var mark = state.wrongMarks[w];
      if (mark.side !== side) continue;
      var age = state.frozen ? 0 : performance.now() - mark.at;
      if (age > 700) continue;
      ctx.globalAlpha = 1 - age / 700;
      nbLine(ctx, mark.x - 15, mark.y - 15, mark.x + 15, mark.y + 15, "#ff3355", 7);
      nbLine(ctx, mark.x + 15, mark.y - 15, mark.x - 15, mark.y + 15, "#ff3355", 7);
      ctx.globalAlpha = 1;
    }
    // Mirrored cursor ring on both pictures.
    var ring = state.usingKeyboard ? state.keyboardRing : state.cursor;
    if (ring && state.phase === "play") {
      nbRing(ctx, ring.x, ring.y, 24, "rgba(255,255,255,0.9)", 3);
      nbRing(ctx, ring.x, ring.y, 30, "rgba(0,255,208,0.55)", 2);
      nbLine(ctx, ring.x - 34, ring.y, ring.x - 18, ring.y, "rgba(255,255,255,0.8)", 3);
      nbLine(ctx, ring.x + 18, ring.y, ring.x + 34, ring.y, "rgba(255,255,255,0.8)", 3);
      nbLine(ctx, ring.x, ring.y - 34, ring.x, ring.y - 18, "rgba(255,255,255,0.8)", 3);
      nbLine(ctx, ring.x, ring.y + 18, ring.x, ring.y + 34, "rgba(255,255,255,0.8)", 3);
    }
    // Celebration particles.
    for (var p = 0; p < state.particles.length; p++) {
      var part = state.particles[p];
      nbCircle(ctx, part.x, part.y, part.r, part.colour);
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 4;
    nbRoundRect(ctx, ox, NB_PANEL_Y, NB_PANEL_W, NB_PANEL_H, 14);
    ctx.stroke();
    nbFillRound(ctx, ox + 12, NB_PANEL_Y + 10, 118, 30, 9, "rgba(10,10,28,0.78)");
    nbText(ctx, side === 0 ? "◀ PICTURE A" : "PICTURE B ▶", ox + 71, NB_PANEL_Y + 26, 15, "#ffffff");
  }
  function drawOverlay() {
    if (state.phase === "play") return;
    ctx.fillStyle = "rgba(8,8,24,0.55)";
    ctx.fillRect(0, 64, 1280, 576);
    // Fireworks behind the victory panel.
    for (var i = 0; i < state.fireworks.length; i++) {
      var fw = state.fireworks[i];
      for (var t = 0; t < 5; t++) {
        ctx.globalAlpha = 0.75 - t * 0.14;
        nbCircle(ctx, fw.x - fw.vx * t * 3, fw.y - fw.vy * t * 3 + t * t, 5 - t * 0.7, fw.colour);
      }
      ctx.globalAlpha = 1;
    }
    nbFillRound(ctx, 340, 196, 600, 320, 24, "rgba(18,18,44,0.96)");
    ctx.strokeStyle = "#ffe14d";
    ctx.lineWidth = 5;
    nbRoundRect(ctx, 340, 196, 600, 320, 24);
    ctx.stroke();
    if (state.phase === "victory") {
      nbGlowText(ctx, "🏆 BAZAAR MASTER!", 640, 252, 46, "#ffe14d");
      nbText(ctx, "PERFECT — ALL 42 DIFFERENCES FOUND", 640, 304, 24, "#3dff6e");
      nbText(ctx, "TIME " + fmtTime(state.totalSeconds) + "   ·   SCORE " + state.score.toLocaleString("en-US"), 640, 352, 27, "#ffffff");
      nbGlowText(ctx, "GRADE " + grade(), 640, 408, 52, "#ff66cc");
      nbText(ctx, "Press Enter to play again", 640, 472, 20, "#9fd8ff");
    } else {
      nbGlowText(ctx, level().name + " CLEAR!", 640, 262, 42, "#3dff6e");
      nbText(ctx, "All 7 differences found in " + fmtTime(state.seconds), 640, 322, 26, "#ffffff");
      nbText(ctx, "Score " + state.score.toLocaleString("en-US") + "  ·  Misses " + state.misses, 640, 366, 24, "#cfe8ff");
      nbText(ctx, "Press Enter or click for the next scene ▶", 640, 440, 22, "#ffe14d");
    }
    for (var s = 0; s < 8; s++) {
      nbStar(ctx, 392 + s * 71, 224 + (s % 2) * 262, 13, s % 2 ? "#ff66cc" : "#00ffd0");
    }
  }
  function render(time) {
    ctx.fillStyle = "#0b0b1c";
    ctx.fillRect(0, 0, 1280, 720);
    drawHud();
    drawPanel(0, time);
    drawPanel(1, time);
    ctx.fillStyle = "#6d4aff";
    ctx.fillRect(638, NB_PANEL_Y, 4, NB_PANEL_H);
    drawBottomStrip();
    drawOverlay();
  }
  function burst(x, y) {
    var colours = ["#3dff6e", "#ffe14d", "#ff66cc", "#00ffd0", "#ffffff"];
    for (var i = 0; i < 18; i++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 1 + Math.random() * 3.4;
      state.particles.push({
        x: x, y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: 2.5 + Math.random() * 3.5,
        colour: colours[i % colours.length],
        life: 46
      });
    }
  }
  function spawnFireworks(count) {
    var colours = ["#ff66cc", "#ffe14d", "#00ffd0", "#ff8833", "#b45cff", "#3dff6e"];
    for (var i = 0; i < count; i++) {
      var cx = 120 + Math.random() * 1040;
      var cy = 120 + Math.random() * 220;
      for (var j = 0; j < 16; j++) {
        var angle = (j / 16) * Math.PI * 2;
        state.fireworks.push({
          x: cx + Math.cos(angle) * (26 + Math.random() * 42),
          y: cy + Math.sin(angle) * (26 + Math.random() * 42),
          vx: Math.cos(angle) * 1.6,
          vy: Math.sin(angle) * 1.6,
          colour: colours[(i + j) % colours.length],
          life: 90
        });
      }
    }
  }
  function startLevel(index) {
    state.level = index;
    state.found = {};
    state.foundCount = 0;
    state.misses = 0;
    state.seconds = 0;
    state.phase = "play";
    state.hintAt = null;
    state.wrongMarks = [];
    state.particles = [];
    state.bonusGiven = false;
    state.levelStartScore = state.score;
  }
  function finishLevel() {
    if (!state.bonusGiven) {
      state.score += Math.max(0, 300 - Math.floor(state.seconds));
      state.totalSeconds += state.seconds;
      state.bonusGiven = true;
    }
    if (state.level === NB_LEVELS.length - 1) {
      state.phase = "victory";
      spawnFireworks(state.frozen ? 7 : 5);
      nbAudio.victory();
    } else {
      state.phase = "clear";
      nbAudio.clear();
    }
  }
  function advance() {
    if (state.phase === "clear") {
      startLevel(state.level + 1);
    } else if (state.phase === "victory") {
      state.score = 1000;
      state.hints = 3;
      state.hintsUsed = 0;
      state.totalMisses = 0;
      state.totalSeconds = 0;
      state.fireworks = [];
      startLevel(0);
    }
  }
  function trySpot(side, x, y) {
    if (state.phase !== "play") { advance(); return; }
    var diffs = level().diffs;
    var best = -1;
    var bestDist = 46;
    for (var i = 0; i < diffs.length; i++) {
      if (state.found[i]) continue;
      var dist = Math.hypot(diffs[i].x - x, diffs[i].y - y);
      if (dist < bestDist) { bestDist = dist; best = i; }
    }
    if (best >= 0) {
      state.found[best] = true;
      state.foundCount++;
      state.score += 150;
      burst(diffs[best].x, diffs[best].y);
      nbAudio.found();
      if (state.hintAt && state.hintAt.x === diffs[best].x) state.hintAt = null;
      if (remaining() === 0) finishLevel();
    } else {
      state.misses++;
      state.totalMisses++;
      state.score = Math.max(0, state.score - 25);
      state.wrongMarks.push({ side: side, x: x, y: y, at: performance.now() });
      state.shakeSide = side;
      state.shakeUntil = performance.now() + 220;
      nbAudio.wrong();
    }
  }
  function useHint() {
    if (state.phase !== "play" || state.hints <= 0) return;
    var open = [];
    for (var i = 0; i < level().diffs.length; i++) {
      if (!state.found[i]) open.push(level().diffs[i]);
    }
    if (!open.length) return;
    state.hints--;
    state.hintsUsed++;
    state.score = Math.max(0, state.score - 100);
    state.hintAt = open[Math.floor(Math.random() * open.length)];
    state.hintUntil = performance.now() + 2400;
    nbAudio.hint();
  }
  function canvasPos(event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * 1280 / rect.width,
      y: (event.clientY - rect.top) * 720 / rect.height
    };
  }
  function panelLocal(pos) {
    if (pos.y < NB_PANEL_Y || pos.y > NB_PANEL_Y + NB_PANEL_H) return null;
    if (pos.x >= NB_LEFT_X && pos.x <= NB_LEFT_X + NB_PANEL_W) {
      return { side: 0, x: pos.x - NB_LEFT_X, y: pos.y - NB_PANEL_Y };
    }
    if (pos.x >= NB_RIGHT_X && pos.x <= NB_RIGHT_X + NB_PANEL_W) {
      return { side: 1, x: pos.x - NB_RIGHT_X, y: pos.y - NB_PANEL_Y };
    }
    return null;
  }
  canvas.addEventListener("mousemove", function (event) {
    var local = panelLocal(canvasPos(event));
    state.cursor = local ? { x: local.x, y: local.y } : null;
    state.usingKeyboard = false;
  });
  canvas.addEventListener("mouseleave", function () { state.cursor = null; });
  canvas.addEventListener("click", function (event) {
    canvas.focus();
    var pos = canvasPos(event);
    if (pos.x >= 1052 && pos.x <= 1184 && pos.y >= 10 && pos.y <= 54) { useHint(); return; }
    if (pos.x >= 1204 && pos.y <= 60) {
      nbAudio.muted = !nbAudio.muted;
      return;
    }
    var local = panelLocal(pos);
    if (local) trySpot(local.side, local.x, local.y);
    else if (state.phase !== "play") advance();
  });
  canvas.addEventListener("keydown", function (event) {
    var key = event.key;
    var step = event.shiftKey ? 28 : 12;
    if (key === "ArrowLeft") state.keyboardRing.x = Math.max(16, state.keyboardRing.x - step);
    else if (key === "ArrowRight") state.keyboardRing.x = Math.min(NB_PANEL_W - 16, state.keyboardRing.x + step);
    else if (key === "ArrowUp") state.keyboardRing.y = Math.max(16, state.keyboardRing.y - step);
    else if (key === "ArrowDown") state.keyboardRing.y = Math.min(NB_PANEL_H - 16, state.keyboardRing.y + step);
    else if (key === " ") trySpot(0, state.keyboardRing.x, state.keyboardRing.y);
    else if (key === "h" || key === "H") useHint();
    else if (key === "m" || key === "M") nbAudio.muted = !nbAudio.muted;
    else if (key === "r" || key === "R") {
      state.score = state.levelStartScore;
      startLevel(state.level);
    } else if (key === "Enter") advance();
    else return;
    if (key.indexOf("Arrow") === 0 || key === " ") {
      state.usingKeyboard = true;
      event.preventDefault();
    }
  });
  // Staged screenshot states: #shot1 .. #shot4 freeze a photogenic moment.
  function stageShot(name) {
    state.frozen = true;
    if (name === "shot1") {
      startLevel(1);
      state.found = { 0: true, 1: true, 4: true };
      state.foundCount = 3;
      state.seconds = 47;
      state.score = 1450;
      state.hints = 3;
      state.cursor = { x: 482, y: 366 };
      burst(248, 386);
    } else if (name === "shot2") {
      startLevel(3);
      state.found = { 0: true };
      state.foundCount = 1;
      state.seconds = 23;
      state.score = 1150;
      state.cursor = { x: 502, y: 262 };
      state.caption = "42 DIFFERENCES ACROSS 6 NEON SCENES";
    } else if (name === "shot3") {
      startLevel(4);
      state.found = { 0: true, 2: true };
      state.foundCount = 2;
      state.seconds = 71;
      state.score = 1200;
      state.hints = 2;
      state.hintsUsed = 1;
      state.hintAt = level().diffs[3];
      state.cursor = { x: 536, y: 404 };
      state.caption = "HINT: A NUDGE, NOT THE ANSWER";
    } else if (name === "shot4") {
      startLevel(5);
      state.found = { 0: true, 1: true, 2: true, 3: true, 4: true, 5: true, 6: true };
      state.foundCount = 7;
      state.seconds = 92;
      state.totalSeconds = 392;
      state.score = 7850;
      state.cursor = null;
      state.phase = "victory";
      spawnFireworks(7);
    }
    state.frozen = true;
  }
  var hash = (window.location.hash || "").replace("#", "");
  if (hash.indexOf("shot") === 0) stageShot(hash);
  else startLevel(0);
  var lastTick = performance.now();
  function frame(now) {
    var dt = Math.min(100, now - lastTick);
    lastTick = now;
    if (!state.frozen) {
      if (state.phase === "play") state.seconds += dt / 1000;
      for (var i = state.particles.length - 1; i >= 0; i--) {
        var p = state.particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.09; p.life--;
        if (p.life <= 0) state.particles.splice(i, 1);
      }
      for (var f = state.fireworks.length - 1; f >= 0; f--) {
        var fw = state.fireworks[f];
        fw.x += fw.vx; fw.y += fw.vy; fw.vy += 0.03; fw.life--;
        if (fw.life <= 0) state.fireworks.splice(f, 1);
      }
      if (state.phase === "victory" && Math.random() < 0.03) spawnFireworks(1);
    }
    render(state.frozen ? state.frozenTime : now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  canvas.focus();
})();
