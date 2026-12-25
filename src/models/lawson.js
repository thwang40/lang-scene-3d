// 「超商・超市 › 🏪 LAWSON」場景 v16：ローソン風コンビニ。外觀：白牆＋藍白招牌「LAWSON ローソン」＋牛奶罐標誌；
// 店内：明亮白色天花板＋LED 燈條、淺灰奶油色磁磚地板、正面玻璃自動門。
// 3 個分區：lawson_entry 入口・雜誌・機台區（自動門、雑誌ラック、ATM、コピー機、買い物かご）、
// lawson_shelves 冷藏・貨架區（弁当・おにぎり冷藏櫃、飲み物玻璃門冷藏櫃、お菓子・カップ麺中島）、
// lawson_counter 櫃檯・熱食結帳區（からあげクン保溫櫃、コーヒーマシン、電子レンジ、レジ袋、レジ＋電子マネー）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
const PI = Math.PI;
const BLUE = "#0a4ea2", LIGHT = "#3f8fd6";

export function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function lawsonSignTex() {
  return canvasTex(1024, 200, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    c.fillStyle = BLUE; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14);
    // 牛奶罐標誌
    const cx = 120, cy = h / 2;
    c.fillStyle = BLUE; c.beginPath(); c.arc(cx, cy, 76, 0, PI * 2); c.fill();
    c.fillStyle = "#ffffff";
    c.beginPath(); c.moveTo(cx - 30, cy - 22); c.lineTo(cx + 30, cy - 22); c.lineTo(cx + 36, cy + 46); c.lineTo(cx - 36, cy + 46); c.closePath(); c.fill();
    c.fillRect(cx - 22, cy - 50, 44, 26);
    c.fillStyle = BLUE; c.fillRect(cx - 26, cy - 56, 52, 9);
    c.fillStyle = LIGHT; c.fillRect(cx - 33, cy + 4, 66, 14);
    c.fillStyle = BLUE; c.font = "bold 118px Arial, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("LAWSON", 230, cy - 8);
    c.font = "bold 44px sans-serif"; c.fillStyle = LIGHT; c.fillText("ローソン", 700, cy + 30);
  });
}

// 共用：便利商店外殼（牆、地板、天花板、正面玻璃、自動門、招牌）
export function buildShell(root, category, F, rooms, opt) {
  const H = 3.2;
  box(root, 13.6, 0.4, 10.6, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 12.6, 0.08, 9.6, mat("#fff", { map: tileTex(opt.tile1, opt.tile2, opt.grout, 8, [6, 5]) }), 0, 0, 0).receiveShadow = true;
  box(F, 13.6, 0.06, 1.2, mat("#fff", { map: tileTex(opt.outTile, opt.outTile2, "#8a8a88", 8, [8, 1]) }), 0, 0, 5.4).receiveShadow = true;
  const wallM = mat(opt.wall, { r: 0.85 });
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  wall(12.8, 3.1, 0.16, wallM, 0, 1.55, -4.88);
  wall(0.16, 3.1, 9.8, wallM, -6.38, 1.55, 0);
  wall(0.16, 3.1, 9.8, wallM, 6.38, 1.55, 0);
  // 天花板＋LED 燈條
  for (const z of [-3.2, -1.0, 1.2, 3.4]) for (const x of [-3.2, 3.2]) box(F, 5.2, 0.04, 0.22, mat("#ffffff", { e: "#ffffff", ei: 1.1 }), x, 3.1, z);
  // 正面玻璃
  const glass = mat("#d8ecff", { t: 0.18, r: 0.05 });
  const frame = mat(opt.frame, { m: 0.4, r: 0.4 });
  for (const [x0, x1] of [[-6.3, -1.3], [1.3, 6.3]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.35, 0.16, wallM, cx, 0.17, 4.8); wall(w, 2.15, 0.04, glass, cx, 1.42, 4.8); for (let x = x0 + 1.25; x < x1; x += 1.25) wall(0.06, 2.15, 0.07, frame, x, 1.42, 4.82); wall(w, 0.08, 0.08, frame, cx, 2.5, 4.82); }
  for (const x of [-1.3, 1.3]) wall(0.12, 2.55, 0.18, frame, x, 1.27, 4.8);
  return { glass, frame, wall };
}

export function buildLawson(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-L"; root.add(F); floors.L = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const EN = rooms.lawson_entry, SH = rooms.lawson_shelves, CO = rooms.lawson_counter;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const { glass } = buildShell(root, category, F, rooms, { tile1: "#e4e6e4", tile2: "#eeece2", grout: "#c8c8c2", outTile: "#b9b7b0", outTile2: "#c6c4bc", wall: "#f7f8f8", frame: "#c9ced4" });
  const white = mat("#f4f5f6", { r: 0.5 }), blue = mat(BLUE, { r: 0.45 }), steel = mat("#c9ced4", { m: 0.7, r: 0.3 });

  // 招牌（朝外 +z，不旋轉 → 從總覽鏡頭由左至右閱讀）
  const sg = lawsonSignTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.05), mat("#fff", { map: sg, e: "#ffffff", ei: 0.45, emap: sg })); sign.position.set(0, 2.82, 4.95); sign.material.side = THREE.DoubleSide; F.add(sign);
  box(F, 8.6, 1.15, 0.12, white, 0, 2.82, 4.88);
  box(F, 12.8, 0.1, 0.2, blue, 0, 2.22, 4.9);
  // 藍色腰線
  box(F, 0.02, 0.12, 9.6, blue, -6.29, 2.3, 0); box(F, 12.6, 0.12, 0.02, blue, 0, 2.3, -4.79);

  // ---------- 冷藏櫃（後牆：弁当・おにぎり） ----------
  const caseBack = (G, x0, x1, z, label, cols) => {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    box(G, w, 2.2, 0.7, white, cx, 1.1, z);
    box(G, w, 0.18, 0.74, blue, cx, 2.25, z);
    const lt = textTex([label], BLUE, "#ffffff", 512, 80, "bold 46px sans-serif");
    box(G, w * 0.6, 0.16, 0.02, mat("#fff", { map: lt, e: "#ffffff", ei: 0.3, emap: lt }), cx, 2.25, z + 0.38);
    for (let s = 0; s < 4; s++) {
      const y = 0.42 + s * 0.45;
      box(G, w - 0.1, 0.03, 0.6, mat("#e8eef4"), cx, y - 0.1, z + 0.05);
      const n = Math.floor((w - 0.3) / 0.32);
      for (let i = 0; i < n; i++) box(G, 0.26, 0.12, 0.22, mat(cols[(i + s) % cols.length], { r: 0.6 }), x0 + 0.25 + i * 0.32, y, z + 0.1);
    }
    box(G, w - 0.06, 1.9, 0.02, mat("#cfe8f8", { t: 0.12 }), cx, 1.15, z + 0.36);
  };
  caseBack(SH, -5.9, -0.6, -4.42, "弁当・おにぎり", ["#f4f1e6", "#2a3a2a", "#f8f4ea", "#e8d8b0", "#dfe8d0"]);

  // ---------- 飲料玻璃門冷藏櫃（左牆） ----------
  const drinkWall = (G, z0, z1, x, label) => {
    const d = z1 - z0, cz = (z0 + z1) / 2;
    box(G, 0.75, 2.2, d, white, x, 1.1, cz);
    box(G, 0.8, 0.2, d, blue, x, 2.25, cz);
    const cols = ["#3a8a3a", "#c83a2a", "#e8c040", "#3a6ac8", "#f0f0f0", "#8a4a2a", "#e07aa0"];
    for (let s = 0; s < 4; s++) {
      const y = 0.4 + s * 0.45;
      box(G, 0.62, 0.03, d - 0.1, mat("#e8eef4"), x + 0.05, y - 0.12, cz);
      const n = Math.floor((d - 0.2) / 0.2);
      for (let i = 0; i < n; i++) { cyl(G, 0.055, 0.055, 0.24, mat(cols[(i + s * 2) % cols.length], { r: 0.35 }), x + 0.08, y, z0 + 0.2 + i * 0.2, 12); cyl(G, 0.025, 0.03, 0.04, mat("#f4f4f4"), x + 0.08, y + 0.14, z0 + 0.2 + i * 0.2, 8); }
    }
    const doors = Math.round(d / 0.75);
    for (let i = 0; i < doors; i++) { const z = z0 + (i + 0.5) * d / doors; box(G, 0.02, 1.9, d / doors - 0.04, mat("#cfe8f8", { t: 0.16 }), x + 0.38, 1.15, z); box(G, 0.04, 1.9, 0.04, steel, x + 0.39, 1.15, z0 + i * d / doors); box(G, 0.03, 0.5, 0.03, mat("#555"), x + 0.41, 1.15, z + d / doors * 0.38); }
    const lt = textTex([label], BLUE, "#ffffff", 400, 80, "bold 46px sans-serif");
    const lab = box(G, 0.02, 0.18, 1.4, mat("#fff", { map: lt, e: "#ffffff", ei: 0.3, emap: lt }), x + 0.41, 2.25, cz);
  };
  drinkWall(SH, -3.9, 1.6, -5.9, "飲み物");

  // ---------- 中島貨架（お菓子・カップ麺） ----------
  const gondola = (G, cx, cz, len, cols, label, bg) => {
    box(G, 0.9, 0.12, len, mat("#d8dce0"), cx, 0.06, cz);
    box(G, 0.06, 1.7, len, white, cx, 0.9, cz);
    for (const s of [-1, 1]) for (let r = 0; r < 4; r++) {
      const y = 0.25 + r * 0.38;
      box(G, 0.42, 0.025, len - 0.05, mat("#eef0f2"), cx + s * 0.24, y, cz);
      const n = Math.floor((len - 0.2) / 0.24);
      for (let i = 0; i < n; i++) box(G, 0.3, 0.24, 0.18, mat(cols[(i + r * 3 + (s > 0 ? 1 : 0)) % cols.length], { r: 0.6 }), cx + s * 0.25, y + 0.13, cz - len / 2 + 0.2 + i * 0.24);
    }
    const lt = textTex([label], bg, "#ffffff", 400, 80, "bold 44px sans-serif");
    box(G, 0.1, 0.2, len * 0.7, mat("#fff", { map: lt, e: "#ffffff", ei: 0.25, emap: lt }), cx, 1.82, cz);
  };
  gondola(SH, -2.6, -0.6, 3.6, ["#e8b030", "#d84a3a", "#4a8ad8", "#f0e0a0", "#7ab84a", "#e88ab0"], "お菓子", BLUE);
  gondola(SH, -0.4, -0.6, 3.6, ["#f0f0e8", "#e0602a", "#f0c040", "#d03030", "#f4e8c0"], "カップめん", BLUE);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px sans-serif") => { const t = textTex(lines, bg, fg, 320, 90, fs); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

  const B = {
    lawson_door(g) { // 自動ドア
      for (const s of [-1, 1]) { box(g, 1.15, 2.3, 0.04, glass, s * 0.6, 1.15, 0); box(g, 0.05, 2.3, 0.06, steel, s * 0.04, 1.15, 0.01); box(g, 0.04, 0.6, 0.03, mat("#8a9098", { m: 0.6 }), s * 0.12, 1.1, 0.04); }
      box(g, 2.6, 0.22, 0.2, mat("#e8eaec"), 0, 2.42, 0);
      box(g, 0.3, 0.08, 0.12, mat("#222"), 0, 2.36, 0.12);
      label(g, ["自動ドア"], "#ffffff", BLUE, 0.7, 0.16, 0, 2.42, 0.11);
      box(g, 2.4, 0.02, 0.9, mat("#3a4a6a"), 0, 0.05, -0.5);
      hit(g, 2.6, 2.6, 0.4, 0, 1.3, 0);
    },
    lawson_magazine(g) { // 雑誌ラック
      box(g, 2.2, 1.45, 0.34, mat("#e6e9ec"), 0, 0.73, -0.04);
      for (let r = 0; r < 3; r++) {
        box(g, 2.12, 0.03, 0.32, white, 0, 0.28 + r * 0.42, 0.0);
        for (let i = 0; i < 8; i++) { const m = box(g, 0.22, 0.3, 0.02, mat(["#d8c8a0", "#b8503a", "#3a5a8a", "#e8e0cc", "#6a8a4a", "#c8a050", "#d06a90", "#4a4a5a"][(r * 3 + i) % 8]), -0.9 + i * 0.26, 0.45 + r * 0.42, 0.08); m.rotation.x = -0.2; }
      }
      box(g, 0.5, 0.01, 0.3, mat("#fff", { map: textTex(["新聞"], "#f4f1e8", "#333", 160, 120, "bold 44px serif") }), 0.7, 1.47, 0.0);
      label(g, ["雑誌"], BLUE, "#ffffff", 0.6, 0.16, -0.6, 1.52, 0.14);
      hit(g, 2.3, 1.7, 0.5, 0, 0.8, 0);
    },
    lawson_atm(g) { // ATM
      rbox(g, 0.9, 1.55, 0.7, 0.04, mat("#e9edf2"), 0, 0.78, 0);
      box(g, 0.92, 0.22, 0.72, blue, 0, 1.62, 0);
      label(g, ["ATM"], BLUE, "#ffffff", 0.5, 0.18, 0, 1.62, 0.37);
      const scr = textTex(["いらっしゃいませ"], "#0a2a5a", "#bfe0ff", 300, 200, "bold 40px sans-serif");
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42), mat("#fff", { map: scr, e: "#ffffff", ei: 0.5, emap: scr })); s.position.set(0, 1.2, 0.3); s.rotation.x = -0.35; g.add(s);
      box(g, 0.66, 0.04, 0.3, mat("#c0c6cc"), 0, 0.92, 0.32);
      for (let i = 0; i < 12; i++) box(g, 0.06, 0.015, 0.05, mat(["#ddd", "#ddd", "#4a8", "#ddd"][i % 4]), -0.2 + (i % 4) * 0.12, 0.945, 0.24 + Math.floor(i / 4) * 0.08);
      box(g, 0.34, 0.03, 0.02, mat("#222"), 0.0, 0.74, 0.355);
      box(g, 0.12, 0.02, 0.02, mat("#3a3"), 0.3, 0.74, 0.355);
      hit(g, 1.0, 1.8, 0.9, 0, 0.85, 0);
    },
    lawson_copier(g) { // コピー機（マルチコピー機）
      rbox(g, 0.85, 1.25, 0.7, 0.03, mat("#f0f1f3"), 0, 0.63, 0);
      box(g, 0.87, 0.12, 0.72, blue, 0, 1.3, 0);
      box(g, 0.7, 0.06, 0.55, mat("#d0d4d8"), 0, 1.39, -0.02);
      const scr = textTex(["コピー", "プリント"], "#ffffff", BLUE, 240, 160, "bold 44px sans-serif");
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.27), mat("#fff", { map: scr, e: "#ffffff", ei: 0.4, emap: scr })); s.position.set(-0.12, 1.5, 0.2); s.rotation.x = -0.6; g.add(s);
      box(g, 0.5, 0.05, 0.3, mat("#333"), 0, 0.95, 0.3);
      box(g, 0.4, 0.005, 0.28, mat("#fff"), 0, 0.98, 0.32);
      label(g, ["マルチコピー機"], "#ffffff", BLUE, 0.7, 0.14, 0, 0.7, 0.36);
      hit(g, 1.0, 1.7, 0.9, 0, 0.8, 0);
    },
    lawson_basket(g) { // 買い物かご
      for (let k = 0; k < 5; k++) {
        const y = 0.06 + k * 0.07;
        rbox(g, 0.46, 0.12, 0.34, 0.02, mat(k % 2 ? "#1f6fc4" : "#2a7fd0", { r: 0.5 }), 0, y, 0);
      }
      box(g, 0.36, 0.02, 0.02, mat("#1a4f90"), 0, 0.5, 0.0);
      for (const s of [-1, 1]) box(g, 0.02, 0.14, 0.02, mat("#1a4f90"), s * 0.17, 0.44, 0);
      hit(g, 0.6, 0.6, 0.5, 0, 0.28, 0);
    },
    lawson_bento(g) { // 弁当・おにぎり（冷藏櫃前的代表：飯糰與便當）
      box(g, 1.3, 0.04, 0.5, mat("#e8eef4"), 0, 0.02, 0);
      for (let i = 0; i < 3; i++) { // おにぎり（三角形）
        const o = cyl(g, 0.13, 0.13, 0.07, mat("#f8f6ee"), -0.42 + i * 0.2, 0.1, 0.08, 3); o.rotation.x = PI / 2; o.rotation.z = PI / 2;
        box(g, 0.1, 0.08, 0.075, mat("#1e2a22"), -0.42 + i * 0.2, 0.07, 0.08);
      }
      for (let i = 0; i < 2; i++) { rbox(g, 0.34, 0.08, 0.24, 0.015, mat("#2a2a2e"), 0.25 + i * 0.0, 0.08, -0.1 + i * 0.0); }
      box(g, 0.3, 0.01, 0.2, mat("#f4efe0"), 0.25, 0.125, -0.1);
      rbox(g, 0.34, 0.08, 0.24, 0.015, mat("#f0f0f0", { t: 0.55 }), 0.3, 0.1, 0.14);
      box(g, 0.2, 0.012, 0.08, mat("#d84a3a"), 0.3, 0.145, 0.14);
      hit(g, 1.4, 0.3, 0.6, 0, 0.12, 0);
    },
    lawson_drinks(g) { // 飲み物
      for (let i = 0; i < 3; i++) {
        const c = ["#3a8a3a", "#c8a060", "#3a6ac8"][i];
        cyl(g, 0.06, 0.06, 0.26, mat(c, { r: 0.3 }), -0.16 + i * 0.16, 0.13, 0, 14);
        cyl(g, 0.025, 0.03, 0.04, mat("#f4f4f4"), -0.16 + i * 0.16, 0.28, 0, 8);
        cyl(g, 0.061, 0.061, 0.1, mat("#ffffff"), -0.16 + i * 0.16, 0.12, 0, 14);
      }
      hit(g, 0.6, 0.4, 0.3, 0, 0.16, 0);
    },
    lawson_snacks(g) { // お菓子
      const cols = ["#e8b030", "#d84a3a", "#4a8ad8"];
      for (let i = 0; i < 3; i++) { const b = box(g, 0.2, 0.28, 0.08, mat(cols[i]), -0.22 + i * 0.22, 0.14, 0); }
      cyl(g, 0.09, 0.08, 0.16, mat("#f0f0e8"), 0.42, 0.08, 0.02, 16);
      hit(g, 0.9, 0.36, 0.3, 0.05, 0.16, 0);
    },
    lawson_karaage(g) { // からあげクン（ホットスナック保溫櫃）
      rbox(g, 1.0, 0.62, 0.6, 0.03, mat("#f4f5f6"), 0, 0.31, 0);
      box(g, 0.92, 0.5, 0.02, mat("#ffe2a8", { t: 0.25 }), 0, 0.32, 0.3);
      for (let s = 0; s < 2; s++) { box(g, 0.9, 0.02, 0.5, steel, 0, 0.16 + s * 0.24, 0); for (let i = 0; i < 5; i++) sph(g, 0.05, mat(s ? "#d8a040" : "#c8882a", { r: 0.7 }), -0.36 + i * 0.18, 0.21 + s * 0.24, 0.05, 1, 0.8, 1); }
      box(g, 1.02, 0.12, 0.62, mat("#e0302a", { e: "#e0302a", ei: 0.2 }), 0, 0.68, 0);
      label(g, ["からあげクン"], "#e0302a", "#fff4c0", 0.8, 0.12, 0, 0.68, 0.315);
      box(g, 1.02, 0.02, 0.62, mat("#fff1c0", { e: "#ffd070", ei: 0.6 }), 0, 0.6, 0);
      hit(g, 1.1, 0.8, 0.7, 0, 0.38, 0);
    },
    lawson_coffee(g) { // コーヒーマシン（マチカフェ）
      rbox(g, 0.62, 0.85, 0.55, 0.03, mat("#2c3138"), 0, 0.43, 0);
      box(g, 0.64, 0.1, 0.57, blue, 0, 0.9, 0);
      const scr = textTex(["MACHI", "café"], "#0a2a5a", "#ffffff", 200, 140, "bold 44px sans-serif");
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.24), mat("#fff", { map: scr, e: "#ffffff", ei: 0.4, emap: scr })); s.position.set(0, 0.64, 0.28); g.add(s);
      box(g, 0.44, 0.03, 0.26, steel, 0, 0.12, 0.2);
      for (const x of [-0.08, 0.08]) cyl(g, 0.015, 0.015, 0.06, steel, x, 0.4, 0.22, 8);
      cyl(g, 0.045, 0.035, 0.12, mat("#f4efe4"), 0, 0.19, 0.2, 14);
      box(g, 0.2, 0.3, 0.2, mat("#5a3a22", { t: 0.7 }), -0.2, 1.1, -0.1);
      label(g, ["コーヒー"], BLUE, "#ffffff", 0.5, 0.1, 0, 0.9, 0.29);
      hit(g, 0.7, 1.3, 0.7, 0, 0.6, 0);
    },
    lawson_microwave(g) { // 電子レンジ
      rbox(g, 0.62, 0.4, 0.46, 0.02, mat("#e8eaec"), 0, 0.2, 0);
      box(g, 0.4, 0.28, 0.01, mat("#1c2026", { r: 0.2 }), -0.08, 0.2, 0.232);
      box(g, 0.12, 0.28, 0.012, mat("#c8ccd0"), 0.22, 0.2, 0.233);
      for (let i = 0; i < 4; i++) box(g, 0.06, 0.03, 0.005, mat("#3a6ac8"), 0.22, 0.3 - i * 0.06, 0.241);
      hit(g, 0.7, 0.45, 0.55, 0, 0.22, 0);
    },
    lawson_bag(g) { // レジ袋
      box(g, 0.3, 0.02, 0.2, steel, 0, 0.01, 0);
      cyl(g, 0.012, 0.012, 0.5, steel, 0, 0.25, -0.08, 8);
      box(g, 0.34, 0.03, 0.03, steel, 0, 0.5, -0.02);
      for (let i = 0; i < 4; i++) { const b = box(g, 0.26, 0.36, 0.01, mat("#f4f8ff", { t: 0.7 }), 0, 0.3, -0.02 + i * 0.012); }
      for (const s of [-1, 1]) tor(g, 0.05, 0.008, mat("#f4f8ff", { t: 0.75 }), s * 0.08, 0.49, 0.02);
      hit(g, 0.45, 0.6, 0.35, 0, 0.28, 0);
    },
    lawson_register(g) { // レジ
      rbox(g, 0.5, 0.36, 0.36, 0.02, mat("#3a3f48"), -0.2, 0.18, -0.02);
      const t = textTex(["合計", "¥680"], "#0a2a1a", "#b8ffd0", 200, 140, "bold 40px sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.24), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(-0.2, 0.42, -0.1); face.rotation.x = -0.5; g.add(face);
      box(g, 0.44, 0.1, 0.4, mat("#d8dce0"), -0.2, 0.05, 0.0);
      // 電子マネー端末
      rbox(g, 0.2, 0.05, 0.26, 0.01, mat("#f0f2f4"), 0.32, 0.03, 0.04);
      const e = textTex(["タッチ"], BLUE, "#e8f2ff", 160, 120, "bold 44px sans-serif");
      const ef = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), mat("#fff", { map: e, e: "#ffffff", ei: 0.4, emap: e })); ef.position.set(0.32, 0.057, 0.04); ef.rotation.x = -PI / 2; g.add(ef);
      hit(g, 1.0, 0.6, 0.55, 0.02, 0.28, 0);
    },
  };
  add("lawson_door", "lawson_entry", 0, 0, 4.8, 0);
  add("lawson_magazine", "lawson_entry", -3.9, 0, 4.35, PI);
  add("lawson_basket", "lawson_entry", -1.9, 0, 3.9, 0);
  add("lawson_atm", "lawson_entry", 5.4, 0, 3.9, PI);
  add("lawson_copier", "lawson_entry", 4.2, 0, 4.0, PI);
  add("lawson_bento", "lawson_shelves", -3.2, 0.0, -3.75, 0);
  add("lawson_drinks", "lawson_shelves", -5.25, 0.0, -1.2, 0);
  add("lawson_snacks", "lawson_shelves", -2.05, 1.01, -0.6, PI / 2);
  // 櫃檯（右牆）
  box(CO, 5.0, 1.0, 0.9, mat("#f0f2f4"), 3.6, 0.5, -4.25);
  box(CO, 5.1, 0.06, 1.0, mat("#dfe6ee"), 3.6, 1.03, -4.25);
  box(CO, 5.0, 0.16, 0.02, blue, 3.6, 0.85, -3.79);
  add("lawson_karaage", "lawson_counter", 1.7, 1.06, -4.2, 0);
  add("lawson_coffee", "lawson_counter", 2.9, 1.06, -4.2, 0);
  add("lawson_microwave", "lawson_counter", 4.0, 1.06, -4.2, 0);
  add("lawson_register", "lawson_counter", 5.0, 1.06, -4.2, 0);
  add("lawson_bag", "lawson_counter", 5.85, 1.06, -4.2, 0);
  return { rooms, objects, floors, H };
}
