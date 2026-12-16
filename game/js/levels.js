// Neon Bazaar level data: six neon market scenes, seven differences each.
// Coordinates are panel-local (each picture is 620 x 560).
var NB_LEVELS = [
  {
    name: "GRAND OPENING", sign: "BAZAAR", sky: "#191938", accent: "#ff4d6d",
    diffs: [
      { x: 92,  y: 104, label: "red flag on the pole" },
      { x: 532, y: 64,  label: "moon shape" },
      { x: 310, y: 132, label: "banner spelling" },
      { x: 310, y: 224, label: "middle canopy colour" },
      { x: 492, y: 456, label: "cat on the barrel" },
      { x: 116, y: 336, label: "balloon cluster" },
      { x: 216, y: 50,  label: "lantern string count" }
    ]
  },
  {
    name: "NOODLE STAND", sign: "NOODLES", sky: "#16203c", accent: "#ffb347",
    diffs: [
      { x: 176, y: 244, label: "steam wisps over the pot" },
      { x: 364, y: 232, label: "chef hat colour" },
      { x: 512, y: 148, label: "noodle sign arrow" },
      { x: 482, y: 366, label: "cash box open or shut" },
      { x: 248, y: 386, label: "chopsticks crossed or parallel" },
      { x: 394, y: 390, label: "second bowl" },
      { x: 82,  y: 438, label: "bicycle by the stall" }
    ]
  },
  {
    name: "FISH MARKET", sign: "FRESH FISH", sky: "#12283e", accent: "#4dd5ff",
    diffs: [
      { x: 186, y: 342, label: "big fish colour" },
      { x: 474, y: 186, label: "price sign number" },
      { x: 398, y: 332, label: "octopus tentacles" },
      { x: 118, y: 456, label: "ice block shape" },
      { x: 504, y: 72,  label: "seagulls in the sky" },
      { x: 530, y: 436, label: "crate stack height" },
      { x: 298, y: 298, label: "scale needle" }
    ]
  },
  {
    name: "ARCADE CORNER", sign: "ARCADE", sky: "#201438", accent: "#ff66cc",
    diffs: [
      { x: 148, y: 268, label: "spaceship colour" },
      { x: 148, y: 402, label: "insert coin light" },
      { x: 362, y: 238, label: "prize shelf toy" },
      { x: 502, y: 262, label: "claw height" },
      { x: 298, y: 456, label: "ticket roll" },
      { x: 512, y: 108, label: "neon arrow colour" },
      { x: 414, y: 434, label: "kid position" }
    ]
  },
  {
    name: "FLOWER SHOP", sign: "FLOWERS", sky: "#18263a", accent: "#7dd87d",
    diffs: [
      { x: 168, y: 282, label: "bouquet flowers" },
      { x: 468, y: 456, label: "watering can colour" },
      { x: 402, y: 176, label: "butterfly colour" },
      { x: 536, y: 404, label: "umbrellas in the stand" },
      { x: 92,  y: 452, label: "potted plant height" },
      { x: 298, y: 168, label: "ribbon bow corner" },
      { x: 548, y: 246, label: "ladder rungs" }
    ]
  },
  {
    name: "MIDNIGHT ALLEY", sign: "ALLEY", sky: "#101024", accent: "#ffe14d",
    diffs: [
      { x: 118, y: 148, label: "streetlamp on or off" },
      { x: 436, y: 118, label: "exit sign letters" },
      { x: 524, y: 452, label: "trash bin lid" },
      { x: 252, y: 242, label: "poster corner" },
      { x: 148, y: 452, label: "bicycle wheel spokes" },
      { x: 364, y: 502, label: "mouse under the cart" },
      { x: 312, y: 362, label: "chain strands" }
    ]
  }
];
var NB_PANEL_W = 620;
var NB_PANEL_H = 560;
var NB_PANEL_Y = 72;
var NB_LEFT_X = 8;
var NB_RIGHT_X = 652;
