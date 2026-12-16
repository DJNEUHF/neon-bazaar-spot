// Small canvas drawing helpers shared by every Neon Bazaar scene.
function nbRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function nbFillRound(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  nbRoundRect(ctx, x, y, w, h, r);
  ctx.fill();
}
function nbCircle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function nbRing(ctx, x, y, r, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}
function nbLine(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
function nbGlowText(ctx, text, x, y, size, colour, align) {
  ctx.save();
  ctx.font = "900 " + size + "px 'Arial Black', Arial, sans-serif";
  ctx.textAlign = align || "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = colour;
  ctx.shadowBlur = 18;
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
  ctx.shadowBlur = 6;
  ctx.fillStyle = "#ffffff";
  ctx.globalAlpha = 0.85;
  ctx.fillText(text, x, y);
  ctx.restore();
}
function nbText(ctx, text, x, y, size, colour, align) {
  ctx.save();
  ctx.font = "900 " + size + "px 'Arial Black', Arial, sans-serif";
  ctx.textAlign = align || "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
  ctx.restore();
}
function nbLantern(ctx, x, y, r, colour) {
  ctx.save();
  ctx.shadowColor = "#ff8833";
  ctx.shadowBlur = 22;
  nbCircle(ctx, x, y, r, colour || "#ff8833");
  ctx.restore();
  nbCircle(ctx, x - r * 0.3, y - r * 0.3, r * 0.42, "#ffcc66");
  ctx.fillStyle = "#8a3324";
  ctx.fillRect(x - r * 0.45, y - r - 5, r * 0.9, 6);
  ctx.fillRect(x - r * 0.45, y + r - 1, r * 0.9, 6);
  nbLine(ctx, x, y + r + 5, x, y + r + 16, "#ffe14d", 3);
}
function nbPerson(ctx, x, y, scale, shirt, skin, hatColour) {
  var s = scale || 1;
  nbFillRound(ctx, x - 22 * s, y, 44 * s, 58 * s, 14 * s, shirt);
  nbCircle(ctx, x, y - 24 * s, 24 * s, skin || "#ffcf9e");
  nbCircle(ctx, x - 8 * s, y - 26 * s, 3.2 * s, "#222233");
  nbCircle(ctx, x + 8 * s, y - 26 * s, 3.2 * s, "#222233");
  ctx.strokeStyle = "#8a4b2a";
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.arc(x, y - 16 * s, 10 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  if (hatColour) {
    nbFillRound(ctx, x - 20 * s, y - 62 * s, 40 * s, 20 * s, 8 * s, hatColour);
    nbCircle(ctx, x - 14 * s, y - 62 * s, 13 * s, hatColour);
    nbCircle(ctx, x + 14 * s, y - 62 * s, 13 * s, hatColour);
    nbCircle(ctx, x, y - 70 * s, 15 * s, hatColour);
  }
}
function nbStall(ctx, x, y, w, canopyA, canopyB, bodyColour) {
  // Counter body, posts, striped trapezoid canopy.
  nbFillRound(ctx, x, y + 78, w, 118, 8, bodyColour || "#3a3a63");
  ctx.fillStyle = "#ffe9c9";
  ctx.fillRect(x + 10, y + 92, w - 20, 52);
  nbLine(ctx, x + 8, y + 196, x + 8, y + 22, "#d9d9ff", 7);
  nbLine(ctx, x + w - 8, y + 196, x + w - 8, y + 22, "#d9d9ff", 7);
  var stripes = 8;
  for (var i = 0; i < stripes; i++) {
    var sx = x - 14 + (w + 28) * i / stripes;
    var sw = (w + 28) / stripes;
    ctx.fillStyle = i % 2 === 0 ? canopyA : canopyB;
    ctx.beginPath();
    ctx.moveTo(sx + 12, y);
    ctx.lineTo(sx + sw + 12, y);
    ctx.lineTo(sx + sw, y + 46);
    ctx.lineTo(sx, y + 46);
    ctx.closePath();
    ctx.fill();
    nbCircle(ctx, sx + sw / 2, y + 48, sw / 2.4, i % 2 === 0 ? canopyA : canopyB);
  }
  ctx.fillStyle = "#5b3a29";
  ctx.fillRect(x - 6, y + 150, w + 12, 16);
}
function nbBicycle(ctx, x, y, colour, solidWheel) {
  nbRing(ctx, x - 34, y + 28, 27, "#e8f6ff", 5);
  if (solidWheel) {
    nbCircle(ctx, x + 40, y + 28, 27, "#9fb6c9");
  } else {
    nbRing(ctx, x + 40, y + 28, 27, "#e8f6ff", 5);
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3;
      nbLine(ctx, x + 40, y + 28, x + 40 + Math.cos(a) * 25, y + 28 + Math.sin(a) * 25, "#cfe8ff", 3);
    }
  }
  nbLine(ctx, x - 34, y + 28, x, y - 18, colour, 6);
  nbLine(ctx, x, y - 18, x + 40, y + 28, colour, 6);
  nbLine(ctx, x - 34, y + 28, x + 8, y + 24, colour, 6);
  nbLine(ctx, x + 8, y + 24, x, y - 18, colour, 6);
  nbLine(ctx, x - 12, y - 26, x + 12, y - 26, "#33334d", 7);
  nbLine(ctx, x + 34, y - 30, x + 48, y - 22, "#33334d", 6);
}
function nbCat(ctx, x, y, colour) {
  nbCircle(ctx, x, y, 24, colour);
  nbCircle(ctx, x, y - 28, 18, colour);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 40); ctx.lineTo(x - 8, y - 58); ctx.lineTo(x - 2, y - 42); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 16, y - 40); ctx.lineTo(x + 8, y - 58); ctx.lineTo(x + 2, y - 42); ctx.closePath(); ctx.fill();
  nbCircle(ctx, x - 6, y - 30, 3, "#1c1c2e");
  nbCircle(ctx, x + 6, y - 30, 3, "#1c1c2e");
  ctx.strokeStyle = colour;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 12);
  ctx.quadraticCurveTo(x + 48, y + 6, x + 44, y - 24);
  ctx.stroke();
}
function nbFish(ctx, x, y, colour, flip) {
  var d = flip ? -1 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(d, 1);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(0, 0, 52, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-46, 0); ctx.lineTo(-78, -28); ctx.lineTo(-78, 28); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.ellipse(8, -8, 34, 12, -0.2, 0, Math.PI * 2);
  ctx.fill();
  nbCircle(ctx, 30, -6, 6, "#ffffff");
  nbCircle(ctx, 32, -6, 3, "#1c1c2e");
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(16, 0, 18, -1.1, 1.1); ctx.stroke();
  ctx.restore();
}
function nbStar(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (var i = 0; i < 10; i++) {
    var a = -Math.PI / 2 + i * Math.PI / 5;
    var rad = i % 2 === 0 ? r : r * 0.45;
    var px = x + Math.cos(a) * rad;
    var py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
