// Scene painting for Neon Bazaar. drawScene paints one picture;
// isRight selects the altered variant of each difference.
function nbBackdrop(ctx, level, seed) {
  var grad = ctx.createLinearGradient(0, 0, 0, NB_PANEL_H);
  grad.addColorStop(0, level.sky);
  grad.addColorStop(0.72, "#232347");
  grad.addColorStop(1, "#2a2a44");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, NB_PANEL_W, NB_PANEL_H);
  for (var i = 0; i < 46; i++) {
    var sx = (i * 137 + seed * 61) % 610 + 5;
    var sy = (i * 53 + seed * 29) % 150 + 8;
    nbCircle(ctx, sx, sy, i % 5 === 0 ? 2.4 : 1.4, i % 3 === 0 ? "#ffe14d" : "#cfe8ff");
  }
  // Rooftop silhouettes with lit windows.
  var roofs = [[0, 96, 120], [104, 70, 110], [206, 108, 130], [330, 76, 118], [442, 100, 96], [532, 66, 92]];
  for (var b = 0; b < roofs.length; b++) {
    var rx = roofs[b][0], ry = roofs[b][1], rw = roofs[b][2];
    ctx.fillStyle = b % 2 ? "#1d1d3d" : "#24244a";
    ctx.fillRect(rx, ry, rw, 430 - ry);
    for (var wy = ry + 22; wy < 400; wy += 42) {
      for (var wx = rx + 14; wx < rx + rw - 16; wx += 34) {
        var lit = ((wx * 7 + wy * 13 + seed * 31) % 5) < 3;
        ctx.fillStyle = lit ? "rgba(255,209,102,0.85)" : "rgba(120,140,200,0.28)";
        ctx.fillRect(wx, wy, 16, 22);
      }
    }
  }
  // Street with neon reflections.
  ctx.fillStyle = "#2e2e52";
  ctx.fillRect(0, 500, NB_PANEL_W, 60);
  ctx.fillStyle = "#3d3d6e";
  ctx.fillRect(0, 500, NB_PANEL_W, 6);
  var streaks = ["#ff66cc", "#00ffd0", "#ffe14d", "#4dd5ff", "#ff8833", "#ff4d6d"];
  for (var s = 0; s < 18; s++) {
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = streaks[s % streaks.length];
    ctx.fillRect(18 + s * 34, 514 + (s % 3) * 13, 22, 5);
  }
  ctx.globalAlpha = 1;
}
function nbStringLights(ctx, y, sag, colours) {
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(6, y);
  ctx.quadraticCurveTo(NB_PANEL_W / 2, y + sag * 2, NB_PANEL_W - 6, y);
  ctx.stroke();
  for (var i = 0; i <= 14; i++) {
    var t = i / 14;
    var x = 6 + (NB_PANEL_W - 12) * t;
    var yy = y + sag * 2 * 2 * t * (1 - t);
    ctx.save();
    ctx.shadowColor = colours[i % colours.length];
    ctx.shadowBlur = 12;
    nbCircle(ctx, x, yy + 7, 5, colours[i % colours.length]);
    ctx.restore();
  }
}
function nbCrate(ctx, x, y, size, colour) {
  nbFillRound(ctx, x, y, size, size, 5, colour);
  ctx.strokeStyle = "rgba(0,0,0,0.4)";
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 5, y + 5, size - 10, size - 10);
  nbLine(ctx, x + 5, y + 5, x + size - 5, y + size - 5, "rgba(0,0,0,0.3)", 4);
  nbLine(ctx, x + size - 5, y + 5, x + 5, y + size - 5, "rgba(0,0,0,0.3)", 4);
}
function nbSceneGrandOpening(ctx, right) {
  // Lantern string: five lanterns on the left picture, six on the right.
  var count = right ? 6 : 5;
  nbLine(ctx, 118, 18, 356, 18, "rgba(255,255,255,0.5)", 3);
  for (var i = 0; i < count; i++) {
    var lx = count === 5 ? 140 + i * 52 : 132 + i * 42;
    nbLantern(ctx, lx, 50, 17, i % 2 ? "#ff4d6d" : "#ff8833");
  }
  // Moon: crescent versus full.
  ctx.save();
  ctx.shadowColor = "#ffe14d";
  ctx.shadowBlur = 24;
  nbCircle(ctx, 532, 64, 30, "#ffe14d");
  ctx.restore();
  if (!right) nbCircle(ctx, 548, 54, 26, "#191938");
  nbCircle(ctx, 524, 56, 5, "rgba(200,160,40,0.7)");
  // Flag on its pole (missing on the right).
  nbLine(ctx, 92, 196, 92, 62, "#e8f6ff", 6);
  nbCircle(ctx, 92, 58, 7, "#ffe14d");
  if (!right) {
    ctx.fillStyle = "#ff3355";
    ctx.beginPath();
    ctx.moveTo(92, 66); ctx.lineTo(152, 84); ctx.lineTo(92, 106); ctx.closePath();
    ctx.fill();
    nbStar(ctx, 112, 86, 10, "#ffffff");
  }
  // Banner with the spelling difference.
  nbFillRound(ctx, 204, 106, 212, 52, 12, "#3d1d5e");
  ctx.strokeStyle = "#ff66cc";
  ctx.lineWidth = 4;
  nbRoundRect(ctx, 204, 106, 212, 52, 12);
  ctx.stroke();
  nbGlowText(ctx, right ? "OPER" : "OPEN", 310, 133, 38, "#00ffd0");
  nbStall(ctx, 24, 206, 164, "#ff4d6d", "#ffffff", "#43306e");
  nbStall(ctx, 220, 196, 182, right ? "#4dd5ff" : "#ffb347", "#ffffff", "#3a3a63");
  nbStall(ctx, 432, 206, 164, "#ff8833", "#ffe14d", "#43306e");
  nbGlowText(ctx, "RAMEN", 106, 322, 22, "#ff66cc");
  nbGlowText(ctx, "TOYS", 514, 322, 22, "#4dd5ff");
  nbPerson(ctx, 310, 330, 0.95, "#ff99bb", "#ffcf9e", null);
  // Balloons: three versus two.
  var balloons = right ? [[96, 318, "#ff4d6d"], [138, 306, "#4dd5ff"]]
                       : [[88, 330, "#ff4d6d"], [118, 306, "#ffe14d"], [148, 332, "#4dd5ff"]];
  for (var b = 0; b < balloons.length; b++) {
    nbLine(ctx, balloons[b][0], balloons[b][1] + 26, 118, 428, "rgba(255,255,255,0.65)", 2);
    ctx.save();
    ctx.shadowColor = balloons[b][2];
    ctx.shadowBlur = 14;
    ctx.fillStyle = balloons[b][2];
    ctx.beginPath();
    ctx.ellipse(balloons[b][0], balloons[b][1], 23, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    nbCircle(ctx, balloons[b][0] - 7, balloons[b][1] - 9, 6, "rgba(255,255,255,0.75)");
  }
  // Barrel and its cat (cat missing on the right).
  nbFillRound(ctx, 458, 462, 68, 72, 10, "#8a5a33");
  ctx.fillStyle = "#6e4525";
  ctx.fillRect(458, 482, 68, 9);
  ctx.fillRect(458, 508, 68, 9);
  if (!right) nbCat(ctx, 492, 440, "#ffb347");
  nbCrate(ctx, 196, 470, 58, "#2e8b6e");
  nbCrate(ctx, 368, 470, 58, "#b5541e");
  nbPerson(ctx, 150, 452, 0.8, "#4dd5ff", "#c98a5e", null);
  nbLantern(ctx, 566, 392, 15, "#ff66cc");
  nbLantern(ctx, 52, 392, 15, "#00ffd0");
}
function nbSceneNoodleStand(ctx, right, time) {
  nbStringLights(ctx, 26, 22, ["#ffb347", "#ff66cc", "#00ffd0", "#ffe14d"]);
  nbGlowText(ctx, "NOODLE BAR", 262, 84, 40, "#ffb347");
  // Hanging sign whose arrow flips direction.
  nbFillRound(ctx, 462, 104, 100, 88, 14, "#33204f");
  ctx.strokeStyle = "#00ffd0";
  ctx.lineWidth = 4;
  nbRoundRect(ctx, 462, 104, 100, 88, 14);
  ctx.stroke();
  var dir = right ? 1 : -1;
  ctx.save();
  ctx.shadowColor = "#00ffd0";
  ctx.shadowBlur = 16;
  ctx.fillStyle = "#00ffd0";
  ctx.beginPath();
  ctx.moveTo(512 - dir * 34, 136);
  ctx.lineTo(512 + dir * 8, 136);
  ctx.lineTo(512 + dir * 8, 122);
  ctx.lineTo(512 + dir * 38, 148);
  ctx.lineTo(512 + dir * 8, 174);
  ctx.lineTo(512 + dir * 8, 160);
  ctx.lineTo(512 - dir * 34, 160);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  nbStall(ctx, 96, 138, 420, "#ff4d6d", "#ffffff", "#3d2c5e");
  // Chef with the hat colour difference.
  nbPerson(ctx, 364, 306, 1.12, "#ffffff", "#ffcf9e", right ? "#ff66cc" : "#ffffff");
  nbFillRound(ctx, 338, 330, 52, 14, 6, "#ff4d6d");
  // Steaming pot: three wisps versus two.
  var wisps = right ? [152, 200] : [138, 176, 214];
  for (var i = 0; i < wisps.length; i++) {
    ctx.strokeStyle = "rgba(220,245,255,0.9)";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    var wob = Math.sin(time / 500 + i * 2) * 5;
    ctx.moveTo(wisps[i], 306);
    ctx.bezierCurveTo(wisps[i] - 16 + wob, 276, wisps[i] + 16 - wob, 254, wisps[i] + wob, 222);
    ctx.stroke();
  }
  ctx.fillStyle = "#57617d";
  ctx.beginPath();
  ctx.ellipse(176, 348, 66, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffb347";
  ctx.beginPath();
  ctx.ellipse(176, 330, 58, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  nbCircle(ctx, 152, 328, 9, "#ff4d6d");
  nbCircle(ctx, 196, 334, 9, "#7dd87d");
  nbCircle(ctx, 176, 324, 8, "#ffe14d");
  // Counter with bowls, chopsticks and the cash box.
  nbFillRound(ctx, 84, 398, 472, 92, 10, "#6e4525");
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(84, 398, 472, 16);
  function bowl(bx, by, colour) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(bx, by, 34, 0.05 * Math.PI, 0.95 * Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath();
    ctx.ellipse(bx, by, 34, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    nbCircle(ctx, bx - 10, by - 2, 6, "#ff4d6d");
    nbCircle(ctx, bx + 12, by - 2, 6, "#7dd87d");
  }
  bowl(248, 392, "#4dd5ff");
  if (!right) bowl(394, 396, "#ff66cc");
  // Chopsticks: crossed versus parallel.
  if (right) {
    nbLine(ctx, 232, 386, 214, 338, "#d9a05b", 6);
    nbLine(ctx, 250, 388, 234, 340, "#d9a05b", 6);
  } else {
    nbLine(ctx, 226, 388, 268, 336, "#d9a05b", 6);
    nbLine(ctx, 272, 388, 230, 336, "#b57e3e", 6);
  }
  // Cash box: shut versus open with coins.
  nbFillRound(ctx, 448, 356, 68, 40, 7, "#2e8b6e");
  ctx.fillStyle = "#ffe14d";
  ctx.fillRect(474, 368, 16, 10);
  if (right) {
    nbFillRound(ctx, 448, 322, 68, 34, 7, "#35a37f");
    nbCircle(ctx, 468, 354, 9, "#ffe14d");
    nbCircle(ctx, 490, 350, 9, "#ffb347");
    nbCircle(ctx, 503, 356, 8, "#ffe14d");
  } else {
    ctx.fillStyle = "#35a37f";
    ctx.fillRect(448, 350, 68, 9);
  }
  if (!right) nbBicycle(ctx, 82, 410, "#ff4d6d", false);
  nbLantern(ctx, 60, 300, 16, "#ff8833");
  nbLantern(ctx, 568, 300, 16, "#ff66cc");
  nbPerson(ctx, 540, 452, 0.78, "#7dd87d", "#8a5a3b", null);
}
function nbSceneFishMarket(ctx, right) {
  nbStringLights(ctx, 24, 20, ["#4dd5ff", "#ffffff", "#ffe14d", "#00ffd0"]);
  nbGlowText(ctx, "FRESH FISH", 250, 82, 40, "#4dd5ff");
  // Seagulls: one versus two.
  function gull(gx, gy, s) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(gx - 24 * s, gy);
    ctx.quadraticCurveTo(gx - 8 * s, gy - 14 * s, gx, gy);
    ctx.quadraticCurveTo(gx + 8 * s, gy - 14 * s, gx + 24 * s, gy);
    ctx.stroke();
    nbCircle(ctx, gx, gy + 3, 5 * s, "#ffffff");
  }
  gull(504, 72, 1);
  if (right) gull(440, 104, 0.8);
  nbStall(ctx, 70, 150, 430, "#4dd5ff", "#ffffff", "#274b63");
  // Price sign number.
  nbFillRound(ctx, 430, 146, 88, 80, 12, "#fff6d8");
  ctx.strokeStyle = "#ff4d6d";
  ctx.lineWidth = 5;
  nbRoundRect(ctx, 430, 146, 88, 80, 12);
  ctx.stroke();
  nbText(ctx, right ? "3" : "5", 474, 180, 52, "#ff3355");
  nbText(ctx, "COINS", 474, 212, 15, "#5b4a2a");
  // Weighing scale with a tilted needle.
  nbFillRound(ctx, 262, 318, 72, 58, 10, "#dfe9f5");
  nbCircle(ctx, 298, 342, 24, "#ffffff");
  nbRing(ctx, 298, 342, 24, "#57617d", 4);
  var needle = right ? -0.7 : 0.75;
  nbLine(ctx, 298, 342, 298 + Math.sin(needle) * 19, 342 - Math.cos(needle) * 19, "#ff3355", 5);
  nbCircle(ctx, 298, 342, 4, "#33334d");
  nbLine(ctx, 298, 318, 298, 282, "#9fb6c9", 7);
  ctx.fillStyle = "#c7d6e8";
  ctx.beginPath();
  ctx.ellipse(298, 278, 42, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  nbFish(ctx, 298, 266, "#ffb347", false);
  // Ice counter, the big colour-swap fish and the octopus.
  nbFillRound(ctx, 70, 372, 430, 96, 10, "#bfe9ff");
  ctx.fillStyle = "#e6f7ff";
  ctx.fillRect(70, 372, 430, 22);
  nbFish(ctx, 186, 342, right ? "#ff8833" : "#2e9bff", false);
  nbFish(ctx, 140, 398, "#ff66cc", true);
  nbFish(ctx, 300, 414, "#ffe14d", false);
  var tentacles = right ? 6 : 5;
  ctx.strokeStyle = "#b45cff";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  for (var t = 0; t < tentacles; t++) {
    var tx = 362 + t * 15;
    ctx.beginPath();
    ctx.moveTo(tx, 344);
    ctx.quadraticCurveTo(tx - 8, 374, tx + (t % 2 ? 12 : -12), 392);
    ctx.stroke();
  }
  ctx.save();
  ctx.shadowColor = "#b45cff";
  ctx.shadowBlur = 14;
  nbCircle(ctx, 398, 318, 34, "#c77dff");
  ctx.restore();
  nbCircle(ctx, 386, 314, 6, "#ffffff");
  nbCircle(ctx, 410, 314, 6, "#ffffff");
  nbCircle(ctx, 387, 315, 3, "#1c1c2e");
  nbCircle(ctx, 411, 315, 3, "#1c1c2e");
  nbCircle(ctx, 376, 330, 6, "#ff99bb");
  nbCircle(ctx, 420, 330, 6, "#ff99bb");
  // Ice: one big cube versus crushed diamonds.
  if (right) {
    var shards = [[92, 470], [122, 448], [148, 476], [106, 492], [140, 500]];
    for (var sh = 0; sh < shards.length; sh++) {
      ctx.fillStyle = sh % 2 ? "#bfe9ff" : "#e6f7ff";
      ctx.beginPath();
      ctx.moveTo(shards[sh][0], shards[sh][1] - 16);
      ctx.lineTo(shards[sh][0] + 15, shards[sh][1]);
      ctx.lineTo(shards[sh][0], shards[sh][1] + 16);
      ctx.lineTo(shards[sh][0] - 15, shards[sh][1]);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    nbFillRound(ctx, 84, 424, 68, 64, 8, "#bfe9ff");
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath();
    ctx.moveTo(92, 482); ctx.lineTo(126, 432); ctx.lineTo(144, 432); ctx.lineTo(112, 482); ctx.closePath();
    ctx.fill();
  }
  // Crates: three versus four.
  var crates = right ? 4 : 3;
  var crateCols = ["#2e8b6e", "#b5541e", "#3a6ea5", "#8a5a33"];
  for (var c = 0; c < crates; c++) {
    nbCrate(ctx, 502, 472 - c * 56, 54, crateCols[c]);
  }
  nbPerson(ctx, 238, 250, 0.85, "#ffe14d", "#c98a5e", "#4dd5ff");
  nbLantern(ctx, 44, 300, 15, "#4dd5ff");
  nbLantern(ctx, 580, 286, 15, "#ff8833");
}
function nbSceneArcadeCorner(ctx, right, time) {
  nbStringLights(ctx, 22, 18, ["#ff66cc", "#ffe14d", "#00ffd0", "#b45cff"]);
  nbGlowText(ctx, "ARCADE", 238, 78, 44, "#ff66cc");
  // Neon arrow colour.
  var arrowColour = right ? "#ff66cc" : "#ffe14d";
  ctx.save();
  ctx.shadowColor = arrowColour;
  ctx.shadowBlur = 20;
  ctx.fillStyle = arrowColour;
  ctx.beginPath();
  ctx.moveTo(466, 92); ctx.lineTo(512, 92); ctx.lineTo(512, 74);
  ctx.lineTo(560, 108); ctx.lineTo(512, 142); ctx.lineTo(512, 124); ctx.lineTo(466, 124);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Arcade cabinet with the spaceship screen.
  nbFillRound(ctx, 62, 168, 172, 318, 16, "#3d1d5e");
  ctx.strokeStyle = "#b45cff";
  ctx.lineWidth = 5;
  nbRoundRect(ctx, 62, 168, 172, 318, 16);
  ctx.stroke();
  nbFillRound(ctx, 82, 196, 132, 140, 12, "#0d2136");
  for (var i = 0; i < 16; i++) {
    nbCircle(ctx, 94 + (i * 37) % 110, 208 + (i * 29) % 112, 2, "#cfe8ff");
  }
  var ship = right ? "#ff3355" : "#3dff6e";
  ctx.save();
  ctx.shadowColor = ship;
  ctx.shadowBlur = 18;
  ctx.fillStyle = ship;
  ctx.beginPath();
  ctx.moveTo(148, 224); ctx.lineTo(176, 292); ctx.lineTo(148, 276); ctx.lineTo(120, 292);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  nbCircle(ctx, 148, 258, 9, "#ffffff");
  nbLine(ctx, 132, 300, 124, 322, "#ffe14d", 6);
  nbLine(ctx, 164, 300, 172, 322, "#ffe14d", 6);
  nbCircle(ctx, 112, 362, 13, "#ff4d6d");
  nbCircle(ctx, 148, 362, 13, "#ffe14d");
  nbCircle(ctx, 184, 362, 13, "#00ffd0");
  // Insert-coin light: lit versus dim.
  nbFillRound(ctx, 84, 384, 128, 36, 9, right ? "#4a4a5e" : "#ffe14d");
  if (!right) {
    ctx.save();
    ctx.shadowColor = "#ffe14d";
    ctx.shadowBlur = 22;
    nbFillRound(ctx, 84, 384, 128, 36, 9, "rgba(255,225,77,0.55)");
    ctx.restore();
  }
  nbText(ctx, "INSERT COIN", 148, 403, 16, right ? "#9a9ab0" : "#5b4a00");
  // Prize shelf: teddy bear versus robot.
  nbFillRound(ctx, 272, 176, 180, 128, 12, "#2c2c54");
  ctx.fillStyle = "#5b3a29";
  ctx.fillRect(272, 292, 180, 12);
  if (right) {
    nbFillRound(ctx, 326, 204, 72, 62, 10, "#9fb6c9");
    nbLine(ctx, 362, 204, 362, 182, "#9fb6c9", 6);
    nbCircle(ctx, 362, 178, 8, "#ff3355");
    nbCircle(ctx, 346, 230, 8, "#00ffd0");
    nbCircle(ctx, 378, 230, 8, "#00ffd0");
    ctx.fillStyle = "#33334d";
    ctx.fillRect(342, 250, 40, 7);
    nbFillRound(ctx, 334, 266, 56, 26, 6, "#7d94ab");
  } else {
    nbCircle(ctx, 330, 202, 17, "#c98a5e");
    nbCircle(ctx, 394, 202, 17, "#c98a5e");
    nbCircle(ctx, 362, 226, 34, "#d9a05b");
    nbCircle(ctx, 350, 222, 5, "#1c1c2e");
    nbCircle(ctx, 374, 222, 5, "#1c1c2e");
    ctx.fillStyle = "#f2d5ae";
    ctx.beginPath();
    ctx.ellipse(362, 240, 16, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    nbCircle(ctx, 362, 276, 22, "#d9a05b");
    nbCircle(ctx, 362, 276, 12, "#f2d5ae");
  }
  nbStar(ctx, 300, 216, 14, "#ffe14d");
  nbStar(ctx, 428, 216, 14, "#ff66cc");
  // Claw machine: claw up versus down.
  nbFillRound(ctx, 448, 168, 132, 250, 14, "rgba(120,220,255,0.18)");
  ctx.strokeStyle = "#4dd5ff";
  ctx.lineWidth = 5;
  nbRoundRect(ctx, 448, 168, 132, 250, 14);
  ctx.stroke();
  var clawY = right ? 306 : 238;
  nbLine(ctx, 502, 176, 502, clawY - 18, "#e8f6ff", 5);
  nbCircle(ctx, 502, clawY - 14, 11, "#ffe14d");
  ctx.strokeStyle = "#e8f6ff";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  for (var claw = -1; claw <= 1; claw++) {
    ctx.beginPath();
    ctx.moveTo(502, clawY - 8);
    ctx.quadraticCurveTo(502 + claw * 30, clawY + 16, 502 + claw * 22, clawY + 38);
    ctx.stroke();
  }
  var plush = ["#ff99bb", "#7dd87d", "#ffe14d", "#b45cff", "#4dd5ff", "#ff8833"];
  for (var p = 0; p < 6; p++) {
    nbCircle(ctx, 474 + (p % 3) * 40, 386 - Math.floor(p / 3) * 34, 19, plush[p]);
    nbCircle(ctx, 468 + (p % 3) * 40, 380 - Math.floor(p / 3) * 34, 3, "#1c1c2e");
    nbCircle(ctx, 480 + (p % 3) * 40, 380 - Math.floor(p / 3) * 34, 3, "#1c1c2e");
  }
  // Ticket roll on the counter (missing on the right).
  nbFillRound(ctx, 252, 478, 220, 26, 8, "#5b3a29");
  if (!right) {
    nbCircle(ctx, 298, 456, 27, "#ff4d6d");
    nbCircle(ctx, 298, 456, 16, "#ffffff");
    nbCircle(ctx, 298, 456, 7, "#ff4d6d");
    ctx.fillStyle = "#ff99bb";
    ctx.fillRect(318, 446, 58, 17);
    nbText(ctx, "TIX", 347, 455, 13, "#7a1030");
  }
  // Kid at the joystick, shifted on the right picture.
  var kidX = right ? 444 : 414;
  nbPerson(ctx, kidX, 436, 0.85, "#00b8a9", "#ffcf9e", "#ff4d6d");
  nbLine(ctx, kidX - 18, 462, kidX - 44, 486, "#ffcf9e", 9);
  nbCircle(ctx, kidX - 48, 484, 10, "#ff3355");
  nbLantern(ctx, 262, 380, 15, "#ff66cc");
  nbPerson(ctx, 300, 380, 0.7, "#ffe14d", "#8a5a3b", null);
}
function nbSceneFlowerShop(ctx, right, time) {
  nbStringLights(ctx, 24, 20, ["#7dd87d", "#ff99bb", "#ffe14d", "#ffffff"]);
  nbGlowText(ctx, "FLOWERS", 240, 80, 42, "#7dd87d");
  // Shop window with the ribbon bow in opposite corners.
  nbFillRound(ctx, 66, 140, 300, 240, 14, "#1e3a34");
  ctx.strokeStyle = "#7dd87d";
  ctx.lineWidth = 6;
  nbRoundRect(ctx, 66, 140, 300, 240, 14);
  ctx.stroke();
  nbLine(ctx, 216, 140, 216, 380, "rgba(125,216,125,0.55)", 5);
  var bowX = right ? 332 : 100;
  ctx.fillStyle = "#ff4d6d";
  ctx.beginPath();
  ctx.moveTo(bowX, 168); ctx.lineTo(bowX - 34, 146); ctx.lineTo(bowX - 30, 192); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bowX, 168); ctx.lineTo(bowX + 34, 146); ctx.lineTo(bowX + 30, 192); ctx.closePath(); ctx.fill();
  nbCircle(ctx, bowX, 168, 11, "#ffe14d");
  // Bouquet: red tulips versus white daisies.
  ctx.fillStyle = "#4dd5ff";
  ctx.beginPath();
  ctx.moveTo(132, 330); ctx.lineTo(204, 330); ctx.lineTo(188, 384); ctx.lineTo(148, 384); ctx.closePath();
  ctx.fill();
  var blooms = [[126, 272], [168, 250], [210, 272], [146, 300], [192, 300]];
  for (var i = 0; i < blooms.length; i++) {
    nbLine(ctx, blooms[i][0], blooms[i][1] + 14, 168, 336, "#2e8b57", 5);
  }
  for (var f = 0; f < blooms.length; f++) {
    if (right) {
      for (var petal = 0; petal < 6; petal++) {
        var pa = petal * Math.PI / 3;
        nbCircle(ctx, blooms[f][0] + Math.cos(pa) * 13, blooms[f][1] + Math.sin(pa) * 13, 10, "#ffffff");
      }
      nbCircle(ctx, blooms[f][0], blooms[f][1], 9, "#ffe14d");
    } else {
      ctx.fillStyle = "#ff3355";
      ctx.beginPath();
      ctx.ellipse(blooms[f][0], blooms[f][1], 16, 21, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ff99bb";
      ctx.beginPath();
      ctx.ellipse(blooms[f][0] - 5, blooms[f][1] - 6, 6, 11, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Smaller pots inside the window.
  nbFillRound(ctx, 252, 330, 52, 46, 7, "#b5541e");
  nbCircle(ctx, 278, 312, 22, "#ff99bb");
  nbCircle(ctx, 260, 324, 15, "#ffe14d");
  nbCircle(ctx, 296, 324, 15, "#b45cff");
  // Butterfly colour, gently bobbing.
  var bobY = Math.sin(time / 420) * 7;
  var wing = right ? "#00c9b8" : "#ff66cc";
  ctx.save();
  ctx.shadowColor = wing;
  ctx.shadowBlur = 14;
  ctx.fillStyle = wing;
  ctx.beginPath(); ctx.ellipse(382, 168 + bobY, 24, 15, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(424, 168 + bobY, 24, 15, 0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(386, 190 + bobY, 18, 12, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(420, 190 + bobY, 18, 12, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  nbLine(ctx, 403, 158 + bobY, 403, 196 + bobY, "#33334d", 7);
  nbCircle(ctx, 403, 154 + bobY, 8, "#33334d");
  // Ladder against the wall: three rungs versus four.
  nbLine(ctx, 522, 164, 514, 340, "#d9a05b", 8);
  nbLine(ctx, 578, 164, 570, 340, "#d9a05b", 8);
  var rungs = right ? 4 : 3;
  for (var r = 0; r < rungs; r++) {
    var ry = 196 + r * (rungs === 3 ? 56 : 42);
    nbLine(ctx, 520 - r * 2, ry, 576 - r * 2, ry, "#b57e3e", 8);
  }
  // Umbrella stand: two versus three umbrellas.
  nbFillRound(ctx, 504, 424, 64, 72, 9, "#3a6ea5");
  ctx.fillStyle = "#2c5685";
  ctx.fillRect(504, 424, 64, 13);
  var umbrellas = right ? [[518, "#ff4d6d"], [540, "#ffe14d"], [560, "#00ffd0"]]
                        : [[524, "#ff4d6d"], [552, "#ffe14d"]];
  for (var u = 0; u < umbrellas.length; u++) {
    nbLine(ctx, umbrellas[u][0], 428, umbrellas[u][0] - 6, 372, "#e8f6ff", 5);
    ctx.fillStyle = umbrellas[u][1];
    ctx.beginPath();
    ctx.arc(umbrellas[u][0] - 6, 376, 27, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
  }
  // Watering can colour.
  var canColour = right ? "#35a37f" : "#2e9bff";
  nbFillRound(ctx, 430, 436, 76, 52, 12, canColour);
  ctx.strokeStyle = canColour;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(468, 436, 26, Math.PI, 0);
  ctx.stroke();
  nbLine(ctx, 434, 452, 398, 428, canColour, 13);
  nbCircle(ctx, 394, 426, 13, canColour);
  nbCircle(ctx, 386, 414, 4, "#bfe9ff");
  nbCircle(ctx, 398, 406, 4, "#bfe9ff");
  // Potted plant on the step: tall versus short.
  nbFillRound(ctx, 58, 470, 68, 48, 8, "#b5541e");
  ctx.fillStyle = "#8a3f16";
  ctx.fillRect(58, 470, 68, 12);
  var plantTop = right ? 440 : 386;
  nbLine(ctx, 92, 472, 92, plantTop + 26, "#2e8b57", 8);
  nbCircle(ctx, 92, plantTop, 30, "#35a37f");
  nbCircle(ctx, 66, plantTop + 22, 20, "#7dd87d");
  nbCircle(ctx, 118, plantTop + 22, 20, "#2e8b57");
  nbCircle(ctx, 92, plantTop - 8, 9, "#ff99bb");
  nbPerson(ctx, 300, 446, 0.85, "#ff99bb", "#ffcf9e", "#ffe14d");
  nbCrate(ctx, 180, 462, 56, "#2e8b6e");
  nbLantern(ctx, 452, 300, 16, "#ff99bb");
}
function nbSceneMidnightAlley(ctx, right) {
  nbGlowText(ctx, "MIDNIGHT", 268, 62, 36, "#b45cff");
  // Streetlamp: glowing versus dark.
  nbLine(ctx, 118, 330, 118, 158, "#57617d", 9);
  nbLine(ctx, 118, 158, 118, 132, "#57617d", 7);
  if (!right) {
    var glow = ctx.createRadialGradient(118, 148, 6, 118, 148, 96);
    glow.addColorStop(0, "rgba(255,225,77,0.75)");
    glow.addColorStop(1, "rgba(255,225,77,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(118, 148, 96, 0, Math.PI * 2);
    ctx.fill();
  }
  nbCircle(ctx, 118, 148, 24, right ? "#4a4a5e" : "#ffe14d");
  nbRing(ctx, 118, 148, 24, "#9fb6c9", 4);
  ctx.fillStyle = "#33334d";
  ctx.beginPath();
  ctx.moveTo(88, 132); ctx.lineTo(148, 132); ctx.lineTo(118, 108); ctx.closePath();
  ctx.fill();
  // Door under the lamp.
  nbFillRound(ctx, 72, 330, 92, 170, 10, "#4a2c4f");
  nbCircle(ctx, 146, 420, 7, "#ffe14d");
  nbFillRound(ctx, 88, 352, 60, 54, 8, "#ffe9a8");
  // EXIT sign losing a letter.
  nbFillRound(ctx, 356, 88, 160, 60, 12, "#2c1030");
  ctx.strokeStyle = "#ff3355";
  ctx.lineWidth = 4;
  nbRoundRect(ctx, 356, 88, 160, 60, 12);
  ctx.stroke();
  nbGlowText(ctx, right ? "EXI" : "EXIT", 436, 119, 42, "#ff3355");
  // Poster with a torn corner.
  nbFillRound(ctx, 196, 176, 112, 132, 6, "#fff3d6");
  nbGlowText(ctx, "JAZZ", 252, 214, 30, "#ff66cc");
  nbCircle(ctx, 252, 262, 24, "#2c2c54");
  nbCircle(ctx, 252, 262, 15, "#ffe14d");
  nbCircle(ctx, 252, 262, 5, "#2c2c54");
  nbText(ctx, "TONIGHT", 252, 296, 15, "#5b4a2a");
  if (right) {
    ctx.fillStyle = "#101024";
    ctx.beginPath();
    ctx.moveTo(308, 176); ctx.lineTo(308, 224); ctx.lineTo(264, 176); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#e8dcc0";
    ctx.beginPath();
    ctx.moveTo(308, 224); ctx.lineTo(282, 196); ctx.lineTo(308, 196); ctx.closePath();
    ctx.fill();
  }
  // Brick hints and a glowing window.
  ctx.strokeStyle = "rgba(255,255,255,0.09)";
  ctx.lineWidth = 3;
  for (var by = 190; by < 480; by += 34) nbLine(ctx, 336, by, 610, by, "rgba(255,255,255,0.09)", 3);
  nbFillRound(ctx, 470, 196, 96, 96, 8, "#ffe9a8");
  nbLine(ctx, 518, 196, 518, 292, "#8a5a33", 6);
  nbLine(ctx, 470, 244, 566, 244, "#8a5a33", 6);
  nbCat(ctx, 518, 272, "#33334d");
  // Chain across the alley: two strands versus one.
  nbLine(ctx, 196, 330, 196, 404, "#9fb6c9", 9);
  nbLine(ctx, 428, 330, 428, 404, "#9fb6c9", 9);
  var strands = right ? [348] : [338, 372];
  for (var s = 0; s < strands.length; s++) {
    ctx.strokeStyle = "#c7d6e8";
    ctx.lineWidth = 5;
    ctx.setLineDash([11, 7]);
    ctx.beginPath();
    ctx.moveTo(196, strands[s]);
    ctx.quadraticCurveTo(312, strands[s] + 42, 428, strands[s]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  nbFillRound(ctx, 296, 378, 32, 38, 7, "#ffe14d");
  nbCircle(ctx, 312, 394, 7, "#5b4a00");
  // Bicycle whose front wheel is spoked or solid.
  nbBicycle(ctx, 108, 424, "#00c9b8", right);
  // Cart with the mouse beneath it.
  nbFillRound(ctx, 292, 436, 150, 44, 9, "#6e4525");
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(292, 436, 150, 12);
  nbCrate(ctx, 306, 386, 52, "#b5541e");
  nbCrate(ctx, 366, 386, 52, "#2e8b6e");
  nbRing(ctx, 322, 494, 17, "#33334d", 7);
  nbRing(ctx, 414, 494, 17, "#33334d", 7);
  if (!right) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(364, 502, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    nbCircle(ctx, 388, 494, 12, "#ffffff");
    nbCircle(ctx, 382, 482, 8, "#ff99bb");
    nbCircle(ctx, 392, 493, 3, "#1c1c2e");
    ctx.strokeStyle = "#ff99bb";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(340, 504);
    ctx.quadraticCurveTo(314, 512, 306, 496);
    ctx.stroke();
  }
  // Trash bin with its lid on or beside it.
  nbFillRound(ctx, 492, 430, 64, 84, 9, "#3f7d5c");
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(506, 442, 8, 60);
  ctx.fillRect(528, 442, 8, 60);
  if (right) {
    ctx.save();
    ctx.translate(578, 500);
    ctx.rotate(0.5);
    nbFillRound(ctx, -36, -9, 72, 18, 8, "#57617d");
    ctx.restore();
    ctx.fillStyle = "#1c2b22";
    ctx.beginPath();
    ctx.ellipse(524, 432, 30, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    nbFillRound(ctx, 486, 414, 76, 20, 9, "#57617d");
    nbFillRound(ctx, 512, 402, 24, 13, 6, "#57617d");
  }
  nbLantern(ctx, 580, 356, 15, "#ff8833");
}
function nbDrawScene(ctx, levelIndex, isRight, time) {
  var level = NB_LEVELS[levelIndex];
  nbBackdrop(ctx, level, levelIndex + 1);
  if (levelIndex === 0) nbSceneGrandOpening(ctx, isRight);
  else if (levelIndex === 1) nbSceneNoodleStand(ctx, isRight, time);
  else if (levelIndex === 2) nbSceneFishMarket(ctx, isRight);
  else if (levelIndex === 3) nbSceneArcadeCorner(ctx, isRight, time);
  else if (levelIndex === 4) nbSceneFlowerShop(ctx, isRight, time);
  else nbSceneMidnightAlley(ctx, isRight);
}
