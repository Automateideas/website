import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";
import { SHARDS } from "@/components/home/Shards";
import { WORKSPACE_ICONS, iconColour } from "@/components/home/workspace-icons";

/**
 * One cloud of small blocks tells the whole story: the logo, then scattered
 * work, then a dashboard, a spreadsheet and a chat, then the logo again.
 * Each element marked data-scene moves the cloud on as it scrolls into view.
 */

type Cell = { x: number; y: number; z: number; s: number; c: string };
type Shape = { pos: Float32Array; size: Float32Array; col: Float32Array };
type Look = { shape: string; tint: string; side: number };

const RED = "#e62e04";
const AMBER = "#ff9d0a";
const GREEN = "#009a6c";
const WHITE = "#fff4ea";
/** The blue people know from React itself. */
const REACT = "#35c8f5";

/** One list per page, in the order of its data-scene elements. First entry is the load. */
const PAGES = {
  home: [
  { shape: "scatter", tint: "#123f96", side: 1 },
  { shape: "logo", tint: "#1a5cd0", side: 1 },
  { shape: "scatter", tint: "#123f96", side: 0 },
  { shape: "react", tint: "#0a78b8", side: 1 },
  { shape: "workspace", tint: "#66758f", side: -1 },
  { shape: "chat", tint: "#008f66", side: 1 },
  { shape: "logo", tint: "#1a5cd0", side: 1 },
  ],
  software: [
    { shape: "scatter", tint: "#0a4f86", side: 1 },
    { shape: "app", tint: "#0a78b8", side: 1 },
    { shape: "sheet", tint: "#123f96", side: -1 },
  ],
  website: [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "page", tint: "#1a5cd0", side: 1 },
    { shape: "lens", tint: "#0a5a94", side: -1 },
  ],
  about: [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "talk", tint: "#1a5cd0", side: 1 },
    { shape: "logo", tint: "#0a5a94", side: -1 },
  ],
  blog: [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "book", tint: "#1a5cd0", side: 1 },
  ],
  lost: [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "missing", tint: "#1a5cd0", side: 1 },
  ],
  cases: [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "quote", tint: "#1a5cd0", side: 1 },
    { shape: "ring", tint: "#007a5c", side: -1 },
    { shape: "printer", tint: "#0a78b8", side: 1 },
    { shape: "crane", tint: "#1a5cd0", side: -1 },
    { shape: "gem", tint: "#123f96", side: 1 },
  ],
  "vercha-jewels": [
    { shape: "scatter", tint: "#00553c", side: 1 },
    { shape: "ring", tint: "#007a5c", side: 1 },
    { shape: "greenSheet", tint: "#0a5a94", side: -1 },
  ],
  "copier-world": [
    { shape: "scatter", tint: "#0a4f86", side: 1 },
    { shape: "printer", tint: "#0a78b8", side: 1 },
    { shape: "chat", tint: "#123f96", side: -1 },
  ],
  "cranex-limited": [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "crane", tint: "#1a5cd0", side: 1 },
    { shape: "clock", tint: "#0a5a94", side: -1 },
  ],
  "dhanvi-diamonds": [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "gem", tint: "#1a5cd0", side: 1 },
    { shape: "bars", tint: "#0a5a94", side: -1 },
  ],
  messages: [
    { shape: "scatter", tint: "#00553c", side: 1 },
    { shape: "broadcast", tint: "#00875c", side: 1 },
    { shape: "bolt", tint: "#00705a", side: -1 },
  ],
  sheets: [
    { shape: "scatter", tint: "#123f96", side: 1 },
    { shape: "greenSheet", tint: "#1a5cd0", side: 1 },
    { shape: "bars", tint: "#0a5a94", side: -1 },
  ],
  script: [
    { shape: "scatter", tint: "#1c3f80", side: 1 },
    { shape: "flow", tint: "#3f6099", side: 1 },
    { shape: "clock", tint: "#1a5cd0", side: -1 },
  ],
  whatsapp: [
    { shape: "scatter", tint: "#00553c", side: 1 },
    { shape: "chat", tint: "#008f66", side: 1 },
    { shape: "badge", tint: "#00826e", side: -1 },
  ],
} satisfies Record<string, Look[]>;

export type StagePage = keyof typeof PAGES;

/** Seeded, so the blocks land the same way on every visit. */
function makeRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function insidePolygon(x: number, y: number, pts: number[][]) {
  let hit = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

function logoCells(): Cell[] {
  const step = 9;
  const unit = 6.9 / 494;
  const colours = { red: RED, amber: AMBER, green: GREEN };
  const out: Cell[] = [];
  for (const name of Object.keys(SHARDS) as (keyof typeof SHARDS)[]) {
    const pts = SHARDS[name].split(" ").map((p) => p.split(",").map(Number));
    for (let y = 4; y < 494; y += step)
      for (let x = 4; x < 512; x += step)
        if (insidePolygon(x, y, pts))
          for (let k = 0; k < 2; k++)
            out.push({
              x: (x - 256) * unit,
              y: (247 - y) * unit,
              z: (k ? -1 : 0) * step * unit,
              s: step * unit * 0.93,
              c: colours[name],
            });
  }
  return out;
}

/** Draws on a grid of columns and rows, centred on the origin. */
function gridPen(cols: number, rows: number, pitch: number) {
  const out: Cell[] = [];
  const put = (c: number, r: number, layer: number, colour: string) =>
    out.push({
      x: (c - (cols - 1) / 2) * pitch,
      y: ((rows - 1) / 2 - r) * pitch,
      z: layer * pitch,
      s: pitch * 0.92,
      c: colour,
    });
  return { out, put };
}

function appCells(): Cell[] {
  const { out, put } = gridPen(46, 33, 0.162);
  for (let r = 0; r < 33; r++)
    for (let c = 0; c < 46; c++)
      put(c, r, 0, r < 3 ? REACT : c < 9 ? "#0d4a6b" : "#08263a");
  for (let i = 0; i < 4; i++)
    for (let c = 2; c < 7; c++) put(c, 6 + i * 4, 1, i === 0 ? WHITE : "#2b8fb8");
  for (let i = 0; i < 3; i++) {
    for (let c = 0; c < 9; c++)
      for (let r = 0; r < 4; r++) put(12 + i * 11 + c, 6 + r, 1, i === 1 ? WHITE : "#176f99");
  }
  [5, 8, 6, 11, 9, 14].forEach((h, i) => {
    for (let r = 0; r < h; r++)
      for (let w = 0; w < 3; w++)
        for (let k = 1; k < 4; k++)
          if (k === 3 || w !== 1) put(13 + i * 5 + w, 30 - r, k, i === 5 ? AMBER : REACT);
  });
  return out;
}

/** Row colours: first column, odd rows, even rows. */
const RED_ROWS = ["#ff7a4d", RED, "#b52a06"];
const GREEN_ROWS = ["#7fdca8", "#12a35a", "#0b7a43"];

function sheetCells(random: () => number, [side, odd, even]: string[]): Cell[] {
  const { out, put } = gridPen(41, 35, 0.172);
  for (let row = 0; row < 12; row++)
    for (let col = 0; col < 6; col++) {
      const lift = row > 0 && col > 0 && random() > 0.8;
      const colour =
        row === 0 ? WHITE : lift ? AMBER : col === 0 ? side : row % 2 ? odd : even;
      for (let x = 0; x < 6; x++)
        for (let y = 0; y < 2; y++)
          for (let k = 0; k < 2; k++) put(col * 7 + x, row * 3 + y, (lift ? 2 : 0) + k, colour);
    }
  return out;
}

function chatCells(): Cell[] {
  const { out, put } = gridPen(44, 36, 0.168);
  const bubble = (c0: number, r0: number, w: number, h: number, colour: string, left: boolean) => {
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; c++) {
        const dx = Math.max(3 - c, c - (w - 4), 0);
        const dy = Math.max(3 - r, r - (h - 4), 0);
        if (dx * dx + dy * dy > 11) continue;
        put(c0 + c, r0 + r, 0, colour);
      }
    for (let t = 0; t < 4; t++)
      for (let c = 0; c < 5 - t; c++)
        put(left ? c0 + 3 + c : c0 + w - 4 - c, r0 + h + t, 0, colour);
  };
  const line = (c0: number, r: number, w: number, colour: string) => {
    for (let c = 0; c < w; c++) for (let y = 0; y < 2; y++) put(c0 + c, r + y, 1, colour);
  };
  bubble(0, 0, 29, 11, WHITE, true);
  line(4, 3, 20, "#3c7a66");
  line(4, 7, 12, "#3c7a66");
  bubble(8, 16, 36, 16, GREEN, false);
  line(12, 19, 26, WHITE);
  line(12, 23, 18, WHITE);
  // The two ticks of a delivered message.
  for (const shift of [0, 5])
    for (const [c, r] of [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]])
      for (const w of [0, 1]) put(30 + shift + c, 24 + r + w, 2, "#8fffd9");
  return out;
}

/** A verified badge: a scalloped seal with a raised tick. */
function badgeCells(): Cell[] {
  const size = 41;
  const { out, put } = gridPen(size, size, 0.158);
  const mid = (size - 1) / 2;
  const tick = [[11, 21, 18, 28], [18, 28, 30, 14]];
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      const dx = c - mid;
      const dy = r - mid;
      if (Math.hypot(dx, dy) > 18 + 1.9 * Math.cos(Math.atan2(dy, dx) * 10)) continue;
      put(c, r, 0, GREEN);
      const onTick = tick.some((s) => toSegment(c, r, s) < 2.1);
      if (onTick) for (let k = 1; k < 4; k++) put(c, r, k, WHITE);
    }
  return out;
}

const toSegment = (c: number, r: number, [x1, y1, x2, y2]: number[]) => {
  const along = ((c - x1) * (x2 - x1) + (r - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2);
  const t = Math.min(1, Math.max(0, along));
  return Math.hypot(c - x1 - t * (x2 - x1), r - y1 - t * (y2 - y1));
};

/** Gmail, Sheets, Docs and Calendar, all wired to one script. */
function flowCells(): Cell[] {
  const { out, put } = gridPen(47, 39, 0.165);
  const wires = [[7, 6, 39, 32], [39, 6, 7, 32]];
  for (let r = 4; r < 35; r++)
    for (let c = 5; c < 42; c++)
      if (wires.some((s) => toSegment(c, r, s) < 1.1)) put(c, r, -1, "#7d9ccb");
  for (let r = 0; r < 13; r++)
    for (let c = 0; c < 15; c++) {
      put(16 + c, 13 + r, 2, AMBER);
      if (c > 4 && c < 11 && Math.abs(r - 6) <= (10 - c) * 0.75) put(16 + c, 13 + r, 3, "#0b1630");
    }
  const { gmail, sheets, docs, calendar } = WORKSPACE_ICONS;
  placeIcon(out, gmail, -2.62, 2.1, 0.2, 0.088);
  placeIcon(out, sheets, 2.62, 2.1, 0.2, 0.088);
  placeIcon(out, docs, -2.62, -2.1, 0.2, 0.084);
  placeIcon(out, calendar, 2.62, -2.1, 0.2, 0.084);
  return out;
}

/** An app window with the React atom standing in front of it. */
function reactCells(): Cell[] {
  const { out, put } = gridPen(46, 33, 0.162);
  for (let r = 0; r < 33; r++)
    for (let c = 0; c < 46; c++) put(c, r, 0, r < 3 ? REACT : c < 9 ? "#0d4a6b" : "#08263a");
  for (let i = 0; i < 4; i++)
    for (let c = 2; c < 7; c++) put(c, 6 + i * 4, 1, i === 0 ? WHITE : "#2b8fb8");
  // The atom uses finer blocks, so its three orbits stay thin and round.
  const fine = 0.112;
  const atom = (x: number, y: number, z: number, colour: string) =>
    out.push({ x: x + 0.72, y: y - 0.22, z, s: fine * 0.92, c: colour });
  for (let r = -23; r <= 23; r++)
    for (let c = -24; c <= 24; c++) {
      const x = c * fine;
      const y = r * fine;
      if (Math.hypot(x, y) < 0.42) for (let k = 0; k < 3; k++) atom(x, y, 0.6 + k * fine, WHITE);
      [0, 60, 120].forEach((turn, n) => {
        const a = (turn * Math.PI) / 180;
        const u = (x * Math.cos(a) + y * Math.sin(a)) / 2.5;
        const v = (y * Math.cos(a) - x * Math.sin(a)) / 0.94;
        const d = Math.hypot(u, v);
        // Distance to the orbit's line.
        const off = (Math.abs(d - 1) * d) / Math.hypot(u / 2.5, v / 0.94);
        if (off < 0.1) for (let k = 0; k < 2; k++) atom(x, y, 0.45 + n * 0.13 + k * fine, REACT);
      });
    }
  return out;
}

function placeIcon(out: Cell[], icon: string[], x0: number, y0: number, z: number, pitch: number) {
  icon.forEach((row, r) =>
    [...row].forEach((letter, c) => {
      const colour = iconColour(letter);
      if (!colour) return;
      out.push({
        x: x0 + (c - (row.length - 1) / 2) * pitch,
        y: y0 + ((icon.length - 1) / 2 - r) * pitch,
        z,
        s: pitch * 0.94,
        c: colour,
      });
    }),
  );
}

/** The five Workspace apps people know, in Google's own artwork. */
function workspaceCells(): Cell[] {
  const out: Cell[] = [];
  const { gmail, sheets, docs, calendar, drive } = WORKSPACE_ICONS;
  placeIcon(out, gmail, -2.6, 1.95, 0, 0.09);
  placeIcon(out, calendar, 2.6, 1.95, 0.3, 0.088);
  placeIcon(out, drive, 0, 0, 0.9, 0.082);
  placeIcon(out, docs, -2.6, -1.95, 0.3, 0.088);
  placeIcon(out, sheets, 2.6, -1.95, 0, 0.09);
  return out;
}

/** One message on the left, the same message reaching many people. */
function broadcastCells(): Cell[] {
  const { out, put } = gridPen(48, 40, 0.14);
  const bubble = (c0: number, r0: number, w: number, h: number, colour: string, layer: number) => {
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; c++) {
        const corner = (c === 0 || c === w - 1) && (r === 0 || r === h - 1);
        if (!corner) put(c0 + c, r0 + r, layer, colour);
      }
    for (let t = 0; t < 2; t++) for (let c = 0; c < 2 - t; c++) put(c0 + 1 + c, r0 + h + t, layer, colour);
  };
  const people = [0, 10, 20, 30];
  for (const top of people)
    for (let r = 0; r < 40; r++)
      for (let c = 14; c < 36; c++)
        if (toSegment(c, r, [14, 18, 36, top + 3]) < 0.8) put(c, r, -1, "#0b5a45");
  bubble(0, 9, 22, 18, GREEN, 1);
  for (const [r, w] of [[13, 15], [17, 15], [21, 9]])
    for (let c = 0; c < w; c++) for (let k = 0; k < 2; k++) put(3 + c, r + k, 2, WHITE);
  people.forEach((top, i) => {
    bubble(34, top, 13, 7, i === 1 ? AMBER : WHITE, 1);
    for (let c = 0; c < 7; c++) put(37 + c, top + 3, 2, i === 1 ? "#5a2c00" : "#3c7a66");
  });
  return out;
}

/** A web page: headline, picture, and a raised button under a pointer. */
function pageCells(): Cell[] {
  const { out, put } = gridPen(42, 33, 0.15);
  const block = (c0: number, r0: number, w: number, h: number, colour: string, from = 1, to = 1) => {
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; c++)
        for (let k = from; k <= to; k++) put(c0 + c, r0 + r, k, colour);
  };
  for (let r = 0; r < 33; r++) for (let c = 0; c < 42; c++) put(c, r, 0, r < 4 ? REACT : WHITE);
  block(2, 1, 6, 2, "#0b2947");
  for (const c of [24, 30, 36]) block(c, 1, 4, 1, "#0b2947");
  block(3, 7, 17, 3, "#0b2947");
  block(3, 11, 12, 3, "#0b2947");
  for (const r of [16, 18]) block(3, r, 15, 1, "#8fb0cc");
  block(3, 21, 15, 6, RED, 1, 3);
  // The picture: a floor of four-colour tiles.
  const tiles = [RED, AMBER, GREEN, "#123f96"];
  for (let r = 0; r < 24; r++)
    for (let c = 0; c < 16; c++)
      put(23 + c, 7 + r, 1, tiles[(Math.floor(r / 4) * 3 + Math.floor(c / 4)) % 4]);
  const pointer = [[13, 23], [13, 32], [15.4, 30], [17, 33], [19, 32], [17.4, 29], [20.5, 29]];
  for (let r = 23; r < 33; r++)
    for (let c = 12; c < 24; c++)
      if (insidePolygon(c + 0.5, r + 0.5, pointer)) put(c, r, 5, "#071426");
  return out;
}

/** A client and the builder, talking to each other directly. */
function talkCells(): Cell[] {
  const { out, put } = gridPen(44, 38, 0.16);
  const person = (mid: number, colour: string) => {
    for (let r = 12; r < 38; r++)
      for (let c = mid - 10; c <= mid + 10; c++) {
        const head = Math.hypot(c - mid, r - 18) < 5.6;
        const body = r > 24 && ((c - mid) / 10.4) ** 2 + ((r - 38) / 12.6) ** 2 < 1;
        if (head || body) for (let k = 0; k < 3; k++) put(c, r, k, colour);
      }
  };
  person(10, WHITE);
  person(33, RED);
  // The builder wears a pair of code brackets.
  for (const s of [[30, 30, 27, 33], [27, 33, 30, 36], [36, 30, 39, 33], [39, 33, 36, 36]])
    for (let r = 29; r < 38; r++)
      for (let c = 25; c < 42; c++) if (toSegment(c, r, s) < 0.75) put(c, r, 3, AMBER);
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 25; c++)
      if (!((c === 0 || c === 24) && (r === 0 || r === 8)))
        for (let k = 0; k < 2; k++) put(9 + c, r, k, AMBER);
  for (let t = 0; t < 3; t++) for (let c = 0; c < 4 - t; c++) put(12 + c, 9 + t, 1, AMBER);
  for (const [r, w] of [[2, 19], [5, 12]])
    for (let c = 0; c < w; c++) for (let y = 0; y < 2; y++) put(12 + c, r + y, 2, "#0b1630");
  return out;
}

/** 404 in the three logo colours. */
function missingCells(): Cell[] {
  const { out, put } = gridPen(47, 25, 0.152);
  const bars: [number, number, number, number, string][] = [
    [0, 0, 4, 15, RED], [4, 11, 5, 4, RED], [9, 0, 4, 25, RED],
    [17, 0, 13, 4, AMBER], [17, 21, 13, 4, AMBER], [17, 4, 4, 17, AMBER], [26, 4, 4, 17, AMBER],
    [34, 0, 4, 15, GREEN], [38, 11, 5, 4, GREEN], [43, 0, 4, 25, GREEN],
  ];
  for (const [c0, r0, w, h, colour] of bars)
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) for (let k = 0; k < 4; k++) put(c0 + c, r0 + r, k, colour);
  return out;
}

/** An open book. The pages rise towards the outer edges. */
function bookCells(): Cell[] {
  const { out, put } = gridPen(46, 32, 0.152);
  for (let r = 0; r < 32; r++)
    for (let c = 0; c < 46; c++) {
      const away = Math.abs(c - 22.5);
      const height = Math.round(Math.sin(Math.min(1, away / 22) * 2.4) * 4);
      if (r < 1 || r > 30 || away > 21.5) {
        put(c, r, 0, RED);
        continue;
      }
      const inner = c < 23 ? c - 4 : 41 - c;
      const line = r > 4 && r < 28 && r % 4 < 2 && inner >= 0 && away > 3;
      const title = r < 9 && c < 23;
      const picture = c > 26 && c < 42 && r > 16 && r < 28;
      const colour = picture
        ? (c + r) % 8 < 4 ? GREEN : "#00704f"
        : line ? (title ? AMBER : "#8fb0cc") : WHITE;
      put(c, r, height, colour);
      put(c, r, height - 1, WHITE);
    }
  return out;
}

/** An opening quotation mark: clients speak on this page. */
function quoteCells(): Cell[] {
  const { out, put } = gridPen(42, 32, 0.165);
  const tail = [[0, 22], [1, 13], [6, 5], [14, 0], [18, 5], [11, 10], [9, 16], [9, 22]];
  for (const [left, colour] of [[0, WHITE], [23, AMBER]] as const)
    for (let r = 0; r < 32; r++)
      for (let c = 0; c < 19; c++)
        if (Math.hypot(c - 9, r - 22) < 9.3 || insidePolygon(c + 0.5, r + 0.5, tail))
          for (let k = 0; k < 3; k++) put(left + c, r, k, colour);
  return out;
}

/** A ring with one stone, for the jeweller. */
function ringCells(): Cell[] {
  const { out, put } = gridPen(37, 43, 0.162);
  const stone = [[8, 5], [13, 0], [24, 0], [29, 5], [18.5, 17]];
  for (let r = 0; r < 43; r++)
    for (let c = 0; c < 37; c++) {
      if (insidePolygon(c + 0.5, r + 0.5, stone)) {
        const facet = r < 5 ? "#ffffff" : c < 14 ? "#cfe6ff" : c < 23 ? "#f2f8ff" : "#8fc0f0";
        for (let k = 0; k < 4; k++) put(c, r, k, facet);
        continue;
      }
      const away = Math.hypot(c - 18, r - 28);
      if (away < 14.6 && away > 10.8) for (let k = 0; k < 3; k++) put(c, r, k, AMBER);
    }
  return out;
}

/** A copier with a page going in and a page coming out. */
function printerCells(): Cell[] {
  const { out, put } = gridPen(42, 38, 0.146);
  const sheet = (c0: number, r0: number, w: number, h: number, layer: number, lines: number[]) => {
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; c++) {
        put(c0 + c, r0 + r, layer, WHITE);
        if (lines.includes(r) && c > 2 && c < w - 3) put(c0 + c, r0 + r, layer + 1, "#8fb0cc");
      }
  };
  sheet(10, 0, 22, 12, 1, [3, 6, 9]);
  for (let r = 12; r < 28; r++)
    for (let c = 0; c < 42; c++) {
      const edge = r === 12 || r === 27 || c === 0 || c === 41;
      const colour = r < 15 ? "#b52a06" : RED;
      put(c, r, 4, colour);
      if (edge) for (let k = 0; k < 4; k++) put(c, r, k, colour);
    }
  for (let i = 0; i < 3; i++)
    for (let c = 0; c < 2; c++) for (let r = 0; r < 2; r++) put(30 + i * 3 + c, 17 + r, 5, i === 0 ? GREEN : AMBER);
  for (let c = 7; c < 35; c++) put(c, 23, 5, "#0b1630");
  sheet(9, 24, 24, 14, 5, [4, 7, 10]);
  return out;
}

/** A gantry crane with a load on the hook. */
function craneCells(): Cell[] {
  const { out, put } = gridPen(46, 38, 0.162);
  const legs = [[6, 8, 1, 37], [6, 8, 11, 37], [39, 8, 34, 37], [39, 8, 44, 37], [3, 25, 9, 25], [36, 25, 42, 25]];
  for (let r = 0; r < 38; r++)
    for (let c = 0; c < 46; c++) {
      if (r < 8) {
        const rail = r < 2 || r > 5 || (c + r) % 8 < 2 || (c - r + 46) % 8 < 2;
        if (rail) for (let k = 0; k < 3; k++) put(c, r, k, AMBER);
      } else if (legs.some((s) => toSegment(c, r, s) < 1.2)) for (let k = 0; k < 2; k++) put(c, r, k, AMBER);
      if (r > 5 && r < 11 && c > 17 && c < 28) for (let k = 3; k < 5; k++) put(c, r, k, WHITE);
      if (r > 10 && r < 20 && (c === 20 || c === 25)) put(c, r, 3, WHITE);
      if (r > 19 && r < 32 && c > 14 && c < 31) {
        const plank = r === 20 || r === 31 || c === 15 || c === 30 || r === 25;
        for (let k = 2; k < 5; k++) if (k === 4 || plank) put(c, r, k, plank ? "#006b4b" : GREEN);
      }
    }
  return out;
}

/** A cut diamond. Each facet has its own height and shade. */
function gemCells(): Cell[] {
  const { out, put } = gridPen(42, 38, 0.168);
  const facets: [number[][], number, string][] = [
    [[[21, 0], [14, 11], [28, 11]], 4, "#ffffff"],
    [[[8, 0], [14, 11], [21, 0]], 3, "#cfe6ff"],
    [[[21, 0], [28, 11], [34, 0]], 3, "#e2f0ff"],
    [[[8, 0], [0, 11], [14, 11]], 2, "#f2f8ff"],
    [[[34, 0], [28, 11], [42, 11]], 2, "#8fc0f0"],
    [[[14, 11], [28, 11], [21, 38]], 4, "#f2f8ff"],
    [[[0, 11], [14, 11], [21, 38]], 2, "#b5d8fb"],
    [[[28, 11], [42, 11], [21, 38]], 2, "#6ba6e0"],
  ];
  for (let r = 0; r < 38; r++)
    for (let c = 0; c < 42; c++) {
      const hit = facets.find(([pts]) => insidePolygon(c + 0.5, r + 0.5, pts));
      if (hit) for (let k = hit[1] - 2; k <= hit[1]; k++) put(c, r, k, hit[2]);
    }
  return out;
}

/** A magnifying glass over a search result. */
function lensCells(): Cell[] {
  const { out, put } = gridPen(42, 42, 0.158);
  for (let r = 0; r < 42; r++)
    for (let c = 0; c < 42; c++) {
      const away = Math.hypot(c - 16, r - 16);
      if (away <= 16 && away > 12.4) for (let k = 0; k < 3; k++) put(c, r, k, AMBER);
      else if (away <= 12.4) put(c, r, 0, "#08263a");
      else if (toSegment(c, r, [28, 28, 38.5, 38.5]) < 2.6) for (let k = 0; k < 3; k++) put(c, r, k, RED);
    }
  for (const [r, w, colour] of [[10, 15, WHITE], [15, 17, "#35a3d0"], [19, 11, "#35a3d0"]] as const)
    for (let c = 0; c < w; c++) for (let y = 0; y < 2; y++) put(8 + c, r + y, 1, colour);
  return out;
}

/** A bolt: this route is the quick one. */
function boltCells(): Cell[] {
  const { out, put } = gridPen(30, 42, 0.16);
  const shape = [[18, 0], [2, 23], [13, 23], [9, 42], [28, 16], [16, 16], [24, 0]];
  for (let r = 0; r < 42; r++)
    for (let c = 0; c < 30; c++)
      if (insidePolygon(c + 0.5, r + 0.5, shape))
        for (let k = 0; k < 4; k++) put(c, r, k, k === 3 ? AMBER : "#c96f00");
  return out;
}

/** A bar chart with real depth, and a line that climbs over it. */
function barCells(): Cell[] {
  const { out, put } = gridPen(43, 36, 0.168);
  const bars: [number, string][] = [[8, RED], [13, RED], [11, AMBER], [19, AMBER], [25, GREEN]];
  for (let c = 0; c < 43; c++) for (let k = -1; k < 6; k++) put(c, 35, k, "#2f5a94");
  bars.forEach(([height, colour], i) => {
    const left = 2 + i * 8;
    for (let r = 0; r < height; r++)
      for (let c = 0; c < 6; c++)
        for (let k = 0; k < 5; k++) {
          // Only the outside is ever seen.
          const shell = k === 4 || c === 0 || c === 5 || r === height - 1;
          if (shell) put(left + c, 34 - r, k, colour);
        }
  });
  const line = bars.map(([height], i) => [4.5 + i * 8, 30 - height]);
  for (let r = 0; r < 34; r++)
    for (let c = 0; c < 43; c++)
      for (let i = 1; i < line.length; i++)
        if (toSegment(c, r, [...line[i - 1], ...line[i]]) < 0.75) {
          put(c, r, 5, WHITE);
          break;
        }
  return out;
}

/** A clock at nine: the hour the sample report runs. */
function clockCells(): Cell[] {
  const size = 41;
  const { out, put } = gridPen(size, size, 0.158);
  const mid = (size - 1) / 2;
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      const away = Math.hypot(c - mid, r - mid);
      if (away > 20) continue;
      if (away > 17) {
        for (let k = 0; k < 3; k++) put(c, r, k, RED);
        continue;
      }
      put(c, r, 0, "#08263a");
      const hand = toSegment(c, r, [mid, mid, mid, mid - 13]) < 1.2 || toSegment(c, r, [mid, mid, mid - 9, mid]) < 1.2;
      const hour = away > 13.5 && away < 16 && (Math.abs(c - mid) < 1.2 || Math.abs(r - mid) < 1.2);
      if (hand) for (let k = 1; k < 4; k++) put(c, r, k, WHITE);
      else if (hour) put(c, r, 1, AMBER);
    }
  return out;
}

function scatterCells(count: number, random: () => number): Cell[] {
  const colours = ["#8f2208", "#5e1505", "#a85c08", "#0b5a45", "#c4370d"];
  return Array.from({ length: count }, () => {
    const a = random() * Math.PI * 2;
    const radius = 3.4 + Math.pow(random(), 0.7) * 9;
    return {
      x: Math.cos(a) * radius * 1.25,
      y: Math.sin(a) * radius * 0.75,
      z: -9 + random() * 14,
      s: 0.05 + Math.pow(random(), 4) * 0.42,
      c: colours[Math.floor(random() * colours.length)],
    };
  });
}

function pack(cells: Cell[], count: number, random: () => number): Shape {
  const pos = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const col = new Float32Array(count * 3);
  const colour = new THREE.Color();
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  for (let i = 0; i < count; i++) {
    const cell = cells[i % cells.length];
    pos.set([cell.x, cell.y, cell.z], i * 3);
    size[i] = i < cells.length ? cell.s : 0;
    colour.set(cell.c).toArray(col, i * 3);
  }
  return { pos, size, col };
}

const SMOKE = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime, uAspect;
  uniform vec2 uPointer, uFocus;
  uniform vec3 uTint, uBase;
  // Whole-number hash: a decimal one rounds differently per cell and leaves seams.
  float hash(vec2 p){
    uvec2 q = uvec2(ivec2(floor(p))) * uvec2(1597334673u, 3812015801u);
    uint n = (q.x ^ q.y) * 1597334673u;
    n = (n ^ (n >> 15)) * 2246822519u;
    return float(n ^ (n >> 13)) / 4294967295.0;
  }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
  }
  float fbm(vec2 p){
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++){ v += a*noise(p); p = mat2(1.6,1.2,-1.2,1.6)*p; a *= 0.5; }
    return v;
  }
  void main(){
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec2 m = (uPointer * 0.5) * vec2(uAspect, 1.0);
    vec2 d = p - m;
    float near = exp(-dot(d, d) * 7.0);
    vec2 q = p * 1.7 + vec2(-d.y, d.x) * near * 1.4;
    float t = uTime * 0.07;
    vec2 w = vec2(fbm(q + vec2(0.0, -t * 2.0)), fbm(q + vec2(5.2, 1.3 - t)));
    float n = fbm(q + 2.6 * w + vec2(t, -t * 1.5));
    float veins = pow(1.0 - abs(n * 2.0 - 1.0), 5.0);
    vec2 f = p - (uFocus * 0.5) * vec2(uAspect, 1.0);
    f.y *= mix(2.4, 1.0, smoothstep(0.7, 1.2, uAspect));
    float glow = exp(-dot(f, f) * 4.2);
    float floorLight = smoothstep(0.05, -0.62, p.y) * 0.22 * smoothstep(0.7, 1.4, uAspect);
    float body = smoothstep(0.3, 0.85, n);
    float light = (glow * 0.62 + floorLight + 0.035) * (body * 0.85 + veins * 0.5) + near * body * 0.12;
    vec3 c = uBase + uTint * light;
    c += uTint.rrr * vec3(1.0, 0.45, 0.12) * pow(light, 3.0) * 0.35;
    gl_FragColor = vec4(c + (hash(vUv * 917.0 + uTime) - 0.5) * 0.002, 1.0);
  }
`;

export function startStage(canvas: HTMLCanvasElement, still: boolean, page: StagePage) {
  const LOOKS: Look[] = PAGES[page];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.z = 16;

  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.22;
  room.dispose();
  pmrem.dispose();

  const key = new THREE.DirectionalLight("#fff1e0", 2.3);
  key.position.set(-5, 7, 9);
  const rim = new THREE.PointLight(RED, 160);
  rim.position.set(3, -5, 4);
  scene.add(key, rim);

  // Smoke is soft, so it is drawn small and stretched.
  const smokeTarget = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, depthBuffer: false });
  const uniforms = {
    uTime: { value: 0 },
    uAspect: { value: 1 },
    uPointer: { value: new THREE.Vector2() },
    uFocus: { value: new THREE.Vector2() },
    // The dark between the lights: cool on the blue pages, warm elsewhere.
    uBase: { value: new THREE.Vector3(0.0009, 0.0022, 0.0062) },
    uTint: { value: new THREE.Color(LOOKS[0].tint) },
  };
  const smokeMaterial = new THREE.ShaderMaterial({
    uniforms,
    fragmentShader: SMOKE,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    depthTest: false,
    toneMapped: false,
  });
  const smokeQuad = new THREE.PlaneGeometry(2, 2);
  const smokeScene = new THREE.Scene();
  const smokeMesh = new THREE.Mesh(smokeQuad, smokeMaterial);
  smokeMesh.frustumCulled = false;
  smokeScene.add(smokeMesh);
  scene.background = smokeTarget.texture;

  const random = makeRandom(20);
  const drawn: Record<string, Cell[]> = {
    logo: logoCells(),
    app: appCells(),
    sheet: sheetCells(random, RED_ROWS),
    chat: chatCells(),
    badge: badgeCells(),
    flow: flowCells(),
    bars: barCells(),
    broadcast: broadcastCells(),
    bolt: boltCells(),
    page: pageCells(),
    react: reactCells(),
    workspace: workspaceCells(),
    quote: quoteCells(),
    book: bookCells(),
    missing: missingCells(),
    ring: ringCells(),
    printer: printerCells(),
    crane: craneCells(),
    gem: gemCells(),
    talk: talkCells(),
    lens: lensCells(),
    clock: clockCells(),
    greenSheet: sheetCells(random, GREEN_ROWS),
  };
  const count = Math.max(...Object.values(drawn).map((c) => c.length));
  drawn.scatter = scatterCells(count, random);
  const shapes: Record<string, Shape> = {};
  for (const name of Object.keys(drawn)) shapes[name] = pack(drawn[name], count, random);

  // A cube with its edges cut: 44 triangles, light enough for office laptops.
  const corners: THREE.Vector3[] = [];
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      for (const z of [-1, 1])
        corners.push(
          new THREE.Vector3(x * 0.5, y * 0.41, z * 0.41),
          new THREE.Vector3(x * 0.41, y * 0.5, z * 0.41),
          new THREE.Vector3(x * 0.41, y * 0.41, z * 0.5),
        );
  const block = new ConvexGeometry(corners);
  const blockMaterial = new THREE.MeshStandardMaterial({ roughness: 0.32, metalness: 0.08 });
  const blocks = new THREE.InstancedMesh(block, blockMaterial, count);
  blocks.frustumCulled = false;
  blocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const colours = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
  colours.setUsage(THREE.DynamicDrawUsage);
  blocks.instanceColor = colours;
  const group = new THREE.Group();
  group.add(blocks);
  scene.add(group);

  const delay = new Float32Array(count);
  const burst = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    delay[i] = random();
    for (let k = 0; k < 3; k++) burst[i * 3 + k] = (random() - 0.5) * 2;
  }

  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
  const tints = LOOKS.map((l) => new THREE.Color(l.tint));
  const pointer = new THREE.Vector2();
  const pointerSoft = new THREE.Vector2();
  let pointerOn = 0;
  let wide = true;
  let viewW = 0;
  const viewH = 2 * 16 * Math.tan(THREE.MathUtils.degToRad(17.5));
  let ratio = Math.min(window.devicePixelRatio, 1.5);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    smokeTarget.setSize(Math.ceil(w / 4), Math.ceil(h / 4));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = w / h;
    wide = w >= 1024;
    viewW = viewH * camera.aspect;
  };

  const ease = (x: number) => {
    const v = Math.min(1, Math.max(0, x));
    return v * v * (3 - 2 * v);
  };

  /** 1 is the hero. Each later section adds 1 as its top crosses the screen. */
  const readScroll = () => {
    const h = window.innerHeight;
    let at = 1;
    for (let i = 1; i < sections.length; i++)
      at += ease((h * 0.85 - sections[i].getBoundingClientRect().top) / (h * 0.8));
    return Math.min(at, LOOKS.length - 1);
  };

  let at = still ? 1 : 0;
  let time = 0;
  let arrived = still;
  let drawnFrames = 0;
  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const scale = new THREE.Vector3();

  const draw = (dt: number) => {
    if (!still) time += dt;
    const target = readScroll();
    if (still) at = Math.round(target);
    else {
      at += (target - at) * (1 - Math.exp(-dt * (arrived ? 5 : 1.9)));
      if (at > 0.97) arrived = true;
    }

    const from = Math.min(Math.floor(at), LOOKS.length - 2);
    const mix = at - from;
    const a = LOOKS[from];
    const b = LOOKS[from + 1];
    const A = shapes[a.shape];
    const B = shapes[b.shape];

    pointerSoft.lerp(pointer, 1 - Math.exp(-dt * 6));
    uniforms.uPointer.value.copy(pointerSoft);
    uniforms.uTime.value = time;
    uniforms.uTint.value.copy(tints[from]).lerp(tints[from + 1], mix);
    rim.color.copy(uniforms.uTint.value);

    // On phones the last logo scrolls away with its text instead of sitting under it.
    const end = sections[sections.length - 1].getBoundingClientRect().top;
    const lift = Math.max(0, -end / window.innerHeight);
    const side = a.side + (b.side - a.side) * ease(mix);
    const size = wide ? Math.min(1, viewW / 17.2) : Math.min(0.6, viewW / 9.4);
    group.position.set(wide ? side * viewW * 0.235 : 0, wide ? -0.15 : viewH * (0.235 + lift), 0);
    group.scale.setScalar(size);
    group.rotation.set(
      -pointerSoft.y * 0.16 + Math.sin(time * 0.5) * 0.05,
      pointerSoft.x * 0.28 - side * 0.34 + Math.sin(time * 0.4) * 0.1,
      0,
    );
    uniforms.uFocus.value.set(group.position.x / (viewW / 2), group.position.y / (viewH / 2));

    const px = (pointerSoft.x * viewW * 0.5 - group.position.x) / size;
    const py = (pointerSoft.y * viewH * 0.5 - group.position.y) / size;
    const looseA = a.shape === "scatter" ? 1 : 0;
    const looseB = b.shape === "scatter" ? 1 : 0;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const k = ease(mix * 1.6 - delay[i] * 0.6);
      const open = Math.sin(Math.PI * k);
      const loose = looseA + (looseB - looseA) * k;
      let x = A.pos[i3] + (B.pos[i3] - A.pos[i3]) * k + burst[i3] * open * 2.6;
      let y = A.pos[i3 + 1] + (B.pos[i3 + 1] - A.pos[i3 + 1]) * k + burst[i3 + 1] * open * 2.2;
      let z = A.pos[i3 + 2] + (B.pos[i3 + 2] - A.pos[i3 + 2]) * k + burst[i3 + 2] * open * 3;

      if (loose > 0.001) {
        const s = Math.sin(time * 0.08 * loose);
        const c = Math.cos(time * 0.08 * loose);
        const rx = x * c - y * s;
        y = x * s + y * c + Math.sin(time * 0.6 + delay[i] * 20) * 0.25 * loose;
        x = rx;
      }
      const set = 1 - loose;
      z += Math.sin(time * 1.5 - x * 0.9 + y * 0.6) * 0.09 * set;

      // Blocks move out of the pointer's way, then return.
      const dx = x - px;
      const dy = y - py;
      const away = Math.exp(-(dx * dx + dy * dy) * 1.1) * pointerOn * set;
      if (away > 0.002) {
        x += dx * away * 0.9 + burst[i3] * away * 0.35;
        y += dy * away * 0.9 + burst[i3 + 1] * away * 0.35;
        z += away * (0.7 + delay[i] * 1.5);
      }

      const spin = open * 3 + away * 1.6 + loose * (time * 0.3 + 2);
      euler.set(burst[i3] * spin, burst[i3 + 1] * spin, burst[i3 + 2] * spin);
      turn.setFromEuler(euler);
      scale.setScalar(Math.max(0.0001, A.size[i] + (B.size[i] - A.size[i]) * k));
      matrix.compose(position.set(x, y, z), turn, scale);
      matrix.toArray(blocks.instanceMatrix.array, i * 16);
      for (let n = 0; n < 3; n++)
        colours.array[i3 + n] = A.col[i3 + n] + (B.col[i3 + n] - A.col[i3 + n]) * k;
    }
    blocks.instanceMatrix.needsUpdate = true;
    colours.needsUpdate = true;

    // The smoke moves slowly, so every other frame is enough.
    if (++drawnFrames % 2) {
      renderer.setRenderTarget(smokeTarget);
      renderer.render(smokeScene, camera);
      renderer.setRenderTarget(null);
    }
    renderer.render(scene, camera);
  };

  // Runs only while visible. Slow devices drop to fewer pixels.
  let frame = 0;
  let last = 0;
  let slow = 0;
  const loop = (now: number) => {
    // The first frame can carry a time from just before the loop was started.
    const gap = Math.max(0, now - last);
    last = now;
    draw(Math.min(gap, 250) / 1000);
    if (gap > 30 && gap < 400) slow++;
    else if (slow > 0) slow -= 0.5;
    if (slow > 45 && ratio > 0.75) {
      ratio = Math.max(0.75, ratio - 0.35);
      slow = 0;
      resize();
    }
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  let onScreen = false;
  const sync = () => {
    const run = onScreen && !document.hidden;
    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (!run) stop();
  };
  const watcher = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || still) return;
    pointerOn = 1;
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
  };
  const sizer = new ResizeObserver(resize);

  resize();
  sizer.observe(canvas);
  watcher.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pointermove", onPointer, { passive: true });

  return () => {
    stop();
    sizer.disconnect();
    watcher.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pointermove", onPointer);
    block.dispose();
    blockMaterial.dispose();
    blocks.dispose();
    smokeQuad.dispose();
    smokeMaterial.dispose();
    smokeTarget.dispose();
    env.dispose();
    renderer.dispose();
  };
}
