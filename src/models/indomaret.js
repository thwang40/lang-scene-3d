// 「超商・超市 › 🏪 Indomaret」場景 v17：印尼國民超商 Indomaret。外觀：白牆＋藍底「Indomaret」招牌，上下黃・紅條（藍・黃・紅三色帶）；
// 店内：明亮白色＋淺色磁磚地板、LED 燈條、正面玻璃自動門＋Selamat Datang 迎賓墊。
// 3 個分區：indo_entry 入口・ATM・咖啡區（プロモ看板、ポイントコーヒー、ATM、ガロン水）、
// indo_aisle 貨架・冷飲區（インスタント麺、スナック菓子、冷たい飲み物玻璃門冷藏櫃、パン棚）、
// indo_checkout 結帳・QRIS・儲值區（レジ、QRIS 立牌、チャージ端末、エコバッグ）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex } from "./kit.js";
import { buildShell, textTex } from "./lawson.js";
const PI = Math.PI;
const BLUE = "#0a4fa8", YELLOW = "#ffd21f", RED = "#e2231a", BROWN = "#5a3418";

function indoSignTex() {
  return canvasTex(1024, 200, (c, w, h) => {
    c.fillStyle = BLUE; c.fillRect(0, 0, w, h);
    c.fillStyle = YELLOW; c.fillRect(0, 0, w, 20);
    c.fillStyle = RED; c.fillRect(0, h - 20, w, 20);
    c.fillStyle = "#ffffff"; c.font = "italic bold 124px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("Indomaret", w / 2 - 20, h / 2 + 4);
    // 小點綴：黃色圓點
    c.fillStyle = YELLOW; c.beginPath(); c.arc(w / 2 + 330, h / 2 - 34, 12, 0, PI * 2); c.fill();
  });
}
function qrTex(bg = "#ffffff") {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    const n = 21, s = (w - 24) / n; let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    c.fillStyle = "#111";
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const finder = (i < 7 && j < 7) || (i >= n - 7 && j < 7) || (i < 7 && j >= n - 7);
      if (!finder && rnd() < 0.48) c.fillRect(12 + i * s, 12 + j * s, s, s);
    }
    for (const [fx, fy] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
      c.fillStyle = "#111"; c.fillRect(12 + fx * s, 12 + fy * s, 7 * s, 7 * s);
      c.fillStyle = bg; c.fillRect(12 + (fx + 1) * s, 12 + (fy + 1) * s, 5 * s, 5 * s);
      c.fillStyle = "#111"; c.fillRect(12 + (fx + 2) * s, 12 + (fy + 2) * s, 3 * s, 3 * s);
    }
  });
}

export function buildIndomaret(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-I"; root.add(F); floors.I = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const EN = rooms.indo_entry, AI = rooms.indo_aisle, CK = rooms.indo_checkout;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const { glass } = buildShell(root, category, F, rooms, { tile1: "#f3f4f2", tile2: "#fbfbf8", grout: "#d8dad6", outTile: "#c9c7c0", outTile2: "#d4d2cb", wall: "#fcfcfc", frame: "#c9ced4" });
  const white = mat("#f4f5f6", { r: 0.5 }), blue = mat(BLUE, { r: 0.45 }), steel = mat("#c9ced4", { m: 0.7, r: 0.3 });

  // 招牌（朝外 +z，不旋轉 → 從總覽鏡頭由左至右閱讀）
  const sg = indoSignTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.05), mat("#fff", { map: sg, e: "#ffffff", ei: 0.45, emap: sg })); sign.position.set(0, 2.82, 4.95); sign.material.side = THREE.DoubleSide; F.add(sign);
  box(F, 8.6, 1.15, 0.12, white, 0, 2.82, 4.88);
  // 藍・黃・紅三色帶
  [[BLUE, 2.34, 0.12], [YELLOW, 2.25, 0.06], [RED, 2.18, 0.06]].forEach(([c, y, t]) => { box(F, 12.8, t, 0.2, mat(c, { e: c, ei: 0.12 }), 0, y, 4.9); box(F, 0.02, t, 9.6, mat(c), -6.29, y, 0); box(F, 12.6, t, 0.02, mat(c), 0, y, -4.79); });

  // ---------- 後牆：冷たい飲み物 玻璃門冷藏櫃 ----------
  const chillerBack = (x0, x1, label) => {
    const w = x1 - x0, cx = (x0 + x1) / 2, z = -4.42;
    box(AI, w, 2.2, 0.7, white, cx, 1.1, z);
    box(AI, w, 0.2, 0.74, blue, cx, 2.25, z);
    const lt = textTex([label], BLUE, "#ffffff", 512, 80, "bold 46px sans-serif");
    box(AI, w * 0.55, 0.17, 0.02, mat("#fff", { map: lt, e: "#ffffff", ei: 0.3, emap: lt }), cx, 2.25, z + 0.38);
    const cols = ["#8a4a22", "#e8f4ff", "#3a8ad8", "#f0c040", "#d83a3a", "#7ac070", "#f4f4f0"];
    for (let s = 0; s < 4; s++) {
      const y = 0.42 + s * 0.45;
      box(AI, w - 0.1, 0.03, 0.6, mat("#e8eef4"), cx, y - 0.12, z + 0.05);
      const n = Math.floor((w - 0.3) / 0.2);
      for (let i = 0; i < n; i++) { cyl(AI, 0.055, 0.055, 0.24, mat(cols[(i + s * 2) % cols.length], { r: 0.35 }), x0 + 0.25 + i * 0.2, y, z + 0.1, 12); cyl(AI, 0.025, 0.03, 0.04, mat(i % 3 ? "#f4f4f4" : "#d83a2a"), x0 + 0.25 + i * 0.2, y + 0.14, z + 0.1, 8); }
    }
    const doors = Math.round(w / 0.75);
    for (let i = 0; i < doors; i++) { const x = x0 + (i + 0.5) * w / doors; box(AI, w / doors - 0.04, 1.9, 0.02, mat("#cfe8f8", { t: 0.16 }), x, 1.15, z + 0.36); box(AI, 0.04, 1.9, 0.04, steel, x0 + i * w / doors, 1.15, z + 0.37); box(AI, 0.03, 0.5, 0.03, mat("#555"), x + w / doors * 0.38, 1.15, z + 0.38); }
  };
  chillerBack(-6.0, -3.3, "MINUMAN DINGIN");

  // ---------- 左牆：パン棚（rak roti） ----------
  const breadWall = (z0, z1) => {
    const d = z1 - z0, cz = (z0 + z1) / 2, x = -5.9;
    box(AI, 0.7, 1.9, d, mat("#f0ece4"), x, 0.95, cz);
    box(AI, 0.74, 0.18, d, mat("#e8b83a"), x, 1.98, cz);
    const cols = ["#f4e2b8", "#f8ecd0", "#e8c890", "#f6e6c4"];
    for (let s = 0; s < 4; s++) {
      const y = 0.25 + s * 0.42;
      box(AI, 0.6, 0.025, d - 0.08, mat("#fbf8f0"), x + 0.04, y, cz);
      const n = Math.floor((d - 0.2) / 0.3);
      for (let i = 0; i < n; i++) { rbox(AI, 0.34, 0.16, 0.24, 0.05, mat(cols[(i + s) % cols.length], { r: 0.7 }), x + 0.08, y + 0.09, z0 + 0.2 + i * 0.3); box(AI, 0.2, 0.06, 0.245, mat(["#2f6fd0", "#d83a3a", "#3aa05a"][(i + s) % 3]), x + 0.08, y + 0.1, z0 + 0.2 + i * 0.3); }
    }
    const lt = textTex(["ROTI"], "#e8b83a", "#5a3418", 300, 80, "bold 50px sans-serif");
    box(AI, 0.02, 0.16, 1.0, mat("#fff", { map: lt, e: "#ffffff", ei: 0.3, emap: lt }), x + 0.38, 1.98, cz);
  };
  breadWall(-3.6, -0.2);

  // ---------- 中島：インスタント麺・スナック菓子 ----------
  const gondola = (cx, cz, len, cols, label, bg, fg, packH = 0.24) => {
    box(AI, 0.9, 0.12, len, mat("#d8dce0"), cx, 0.06, cz);
    box(AI, 0.06, 1.7, len, white, cx, 0.9, cz);
    for (const s of [-1, 1]) for (let r = 0; r < 4; r++) {
      const y = 0.25 + r * 0.38;
      box(AI, 0.42, 0.025, len - 0.05, mat("#eef0f2"), cx + s * 0.24, y, cz);
      const n = Math.floor((len - 0.2) / 0.24);
      for (let i = 0; i < n; i++) { const c = cols[(i + r * 3 + (s > 0 ? 1 : 0)) % cols.length]; box(AI, 0.3, packH, 0.18, mat(c, { r: 0.6 }), cx + s * 0.25, y + packH / 2 + 0.01, cz - len / 2 + 0.2 + i * 0.24); box(AI, 0.3, packH * 0.28, 0.185, mat("#fff8e0"), cx + s * 0.25, y + packH * 0.62, cz - len / 2 + 0.2 + i * 0.24); }
    }
    const lt = textTex([label], bg, fg, 400, 80, "bold 44px sans-serif");
    box(AI, 0.1, 0.2, len * 0.7, mat("#fff", { map: lt, e: "#ffffff", ei: 0.25, emap: lt }), cx, 1.82, cz);
  };
  gondola(-2.6, -0.8, 3.4, ["#e0302a", "#f0b020", "#f4e8c0", "#d0402a", "#f08a20"], "MI INSTAN", RED, "#fff4c0", 0.16);
  gondola(-0.5, -0.8, 3.4, ["#e8b030", "#d84a3a", "#4a8ad8", "#f0e0a0", "#7ab84a", "#e88ab0"], "CAMILAN", BLUE, "#ffffff", 0.26);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px sans-serif") => { const t = textTex(lines, bg, fg, 320, 90, fs); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

  const m0 = textTex(["Selamat Datang"], BLUE, "#ffffff", 512, 160, "bold 70px sans-serif");
  const B = {
    indo_promo(g) { // プロモ看板（A 字型立牌）＋ Selamat Datang 迎賓墊
      const board = textTex(["PROMO", "MINGGU INI", "DISKON 20%"], YELLOW, RED, 300, 400, "bold 60px sans-serif");
      for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.95), mat("#fff", { map: board, e: "#ffffff", ei: 0.2, emap: board })); p.position.set(0, 0.62, s * 0.2); p.rotation.x = s * 0.22; p.rotation.y = s > 0 ? 0 : PI; g.add(p); }
      for (const s of [-1, 1]) box(g, 0.74, 0.04, 0.04, mat(BLUE), 0, 1.1, s * 0.1);
      // 迎賓墊
      const m = textTex(["Selamat Datang"], BLUE, "#ffffff", 512, 160, "bold 70px sans-serif");

      hit(g, 0.9, 1.2, 0.6, 0, 0.6, 0);
    },
    indo_coffee(g) { // ポイントコーヒー（Point Coffee 吧台）
      rbox(g, 1.9, 1.0, 0.8, 0.03, mat("#f2efe8"), 0, 0.5, 0);
      box(g, 1.96, 0.06, 0.86, mat("#3a2414"), 0, 1.03, 0);
      box(g, 1.9, 0.22, 0.02, mat(BROWN), 0, 0.78, 0.41);
      label(g, ["Point Coffee"], BROWN, "#ffd98a", 1.1, 0.18, 0, 0.78, 0.425);
      // 義式咖啡機
      rbox(g, 0.7, 0.55, 0.5, 0.03, mat("#2c2f36", { m: 0.3 }), -0.5, 1.34, -0.08);
      box(g, 0.72, 0.06, 0.52, mat(YELLOW), -0.5, 1.64, -0.08);
      box(g, 0.5, 0.03, 0.24, steel, -0.5, 1.1, 0.1);
      for (const x of [-0.58, -0.42]) cyl(g, 0.015, 0.015, 0.07, steel, x, 1.42, 0.16, 8);
      cyl(g, 0.04, 0.032, 0.09, mat("#f4efe4"), -0.5, 1.16, 0.1, 12);
      label(g, ["ESPRESSO"], "#2c2f36", "#ffffff", 0.4, 0.1, -0.5, 1.5, 0.175);
      // 冰咖啡杯（透明杯＋咖啡＋冰塊＋吸管）
      for (let i = 0; i < 3; i++) {
        const x = 0.2 + i * 0.24;
        cyl(g, 0.07, 0.055, 0.22, mat("#d8ecff", { t: 0.45 }), x, 1.17, 0.12, 14);
        cyl(g, 0.062, 0.05, 0.14, mat("#6a3e1e"), x, 1.14, 0.12, 14);
        for (let k = 0; k < 2; k++) box(g, 0.035, 0.035, 0.035, mat("#eef8ff", { t: 0.7 }), x - 0.02 + k * 0.04, 1.24, 0.12);
        cyl(g, 0.007, 0.007, 0.16, mat(i % 2 ? RED : YELLOW), x + 0.02, 1.34, 0.12, 6);
      }
      // 上方招牌
      for (const x of [-0.8, 0.8]) cyl(g, 0.015, 0.015, 0.5, steel, x, 2.0, -0.3, 8);
      box(g, 1.8, 0.36, 0.06, mat(BROWN), 0, 2.3, -0.3);
      label(g, ["Point Coffee"], BROWN, "#ffd98a", 1.6, 0.3, 0, 2.3, -0.265, 0, "italic bold 60px sans-serif");
      hit(g, 2.0, 2.5, 1.0, 0, 1.25, 0);
    },
    indo_atm(g) { // ATM
      rbox(g, 0.9, 1.55, 0.7, 0.04, mat("#e9edf2"), 0, 0.78, 0);
      box(g, 0.92, 0.22, 0.72, blue, 0, 1.62, 0);
      box(g, 0.92, 0.05, 0.73, mat(YELLOW), 0, 1.49, 0);
      label(g, ["ATM"], BLUE, "#ffffff", 0.5, 0.18, 0, 1.62, 0.37);
      const scr = textTex(["SELAMAT", "DATANG"], "#062a5a", "#bfe0ff", 300, 200, "bold 44px sans-serif");
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42), mat("#fff", { map: scr, e: "#ffffff", ei: 0.5, emap: scr })); s.position.set(0, 1.2, 0.3); s.rotation.x = -0.35; g.add(s);
      box(g, 0.66, 0.04, 0.3, mat("#c0c6cc"), 0, 0.92, 0.32);
      for (let i = 0; i < 12; i++) box(g, 0.06, 0.015, 0.05, mat(["#ddd", "#ddd", "#4a8", "#ddd"][i % 4]), -0.2 + (i % 4) * 0.12, 0.945, 0.24 + Math.floor(i / 4) * 0.08);
      box(g, 0.34, 0.03, 0.02, mat("#222"), 0.0, 0.74, 0.355);
      hit(g, 1.0, 1.8, 0.9, 0, 0.85, 0);
    },
    indo_galon(g) { // ガロン水（Aqua 風藍色 19L 水桶架）
      box(g, 1.5, 0.08, 0.6, steel, 0, 0.04, 0);
      for (const x of [-0.72, 0.72]) for (const z of [-0.27, 0.27]) box(g, 0.04, 1.5, 0.04, steel, x, 0.75, z);
      const jug = (x, y, z) => {
        cyl(g, 0.17, 0.18, 0.46, mat("#3a8fe0", { t: 0.82, r: 0.25 }), x, y + 0.23, z, 18);
        sph(g, 0.17, mat("#3a8fe0", { t: 0.82, r: 0.25 }), x, y + 0.44, z, 1, 0.45, 1);
        cyl(g, 0.05, 0.055, 0.08, mat("#e8f2fc"), x, y + 0.54, z, 10);
        cyl(g, 0.181, 0.181, 0.12, mat("#ffffff"), x, y + 0.24, z, 18);
      };
      for (let i = 0; i < 3; i++) jug(-0.46 + i * 0.46, 0.08, 0);
      for (let i = 0; i < 3; i++) jug(-0.46 + i * 0.46, 0.78, 0);
      box(g, 1.5, 0.04, 0.6, steel, 0, 0.76, 0);
      label(g, ["GALON AIR"], BLUE, "#ffffff", 0.9, 0.18, 0, 1.56, 0.3);
      hit(g, 1.6, 1.7, 0.7, 0, 0.85, 0);
    },
    indo_noodle(g) { // インスタント麺（Indomie 風包裝）
      for (let i = 0; i < 4; i++) { const b = box(g, 0.24, 0.15, 0.1, mat(["#e0302a", "#f0b020", "#f4e8c0", "#d0402a"][i]), -0.36 + i * 0.24, 0.075, 0); box(g, 0.24, 0.04, 0.105, mat("#fff8e0"), -0.36 + i * 0.24, 0.09, 0); }
      for (let i = 0; i < 3; i++) box(g, 0.24, 0.15, 0.1, mat(["#f0b020", "#e0302a", "#f08a20"][i]), -0.24 + i * 0.24, 0.225, -0.01);
      hit(g, 1.0, 0.34, 0.3, 0, 0.16, 0);
    },
    indo_snack(g) { // スナック菓子
      const cols = ["#e8b030", "#d84a3a", "#4a8ad8", "#7ab84a"];
      for (let i = 0; i < 4; i++) box(g, 0.18, 0.28, 0.07, mat(cols[i]), -0.3 + i * 0.2, 0.14, 0);
      rbox(g, 0.26, 0.12, 0.1, 0.02, mat("#f0d890"), 0.46, 0.06, 0.02);
      hit(g, 1.1, 0.34, 0.3, 0.05, 0.16, 0);
    },
    indo_chiller(g) { // 冷たい飲み物（teh botol・水・運動飲料）
      const items = [["#8a4a22", "#d83a2a"], ["#e8f4ff", "#3a8ad8"], ["#3a8ad8", "#f4f4f4"], ["#f0c040", "#3aa05a"]];
      items.forEach(([c, cap], i) => { cyl(g, 0.06, 0.06, 0.26, mat(c, { r: 0.3 }), -0.24 + i * 0.16, 0.13, 0, 14); cyl(g, 0.025, 0.03, 0.04, mat(cap), -0.24 + i * 0.16, 0.28, 0, 8); cyl(g, 0.061, 0.061, 0.1, mat("#ffffff"), -0.24 + i * 0.16, 0.12, 0, 14); });
      hit(g, 0.75, 0.4, 0.3, 0, 0.16, 0);
    },
    indo_bread(g) { // パン棚（Sari Roti 風包裝麵包）
      for (let i = 0; i < 3; i++) { rbox(g, 0.3, 0.14, 0.2, 0.05, mat(["#f4e2b8", "#f8ecd0", "#e8c890"][i], { r: 0.7 }), -0.32 + i * 0.32, 0.07, 0); box(g, 0.18, 0.05, 0.205, mat(["#2f6fd0", "#d83a3a", "#3aa05a"][i]), -0.32 + i * 0.32, 0.08, 0); }
      rbox(g, 0.3, 0.14, 0.2, 0.05, mat("#f6e6c4", { r: 0.7 }), -0.16, 0.21, -0.01);
      hit(g, 1.0, 0.32, 0.3, 0, 0.15, 0);
    },
    indo_register(g) { // レジ（收銀機）
      rbox(g, 0.56, 0.34, 0.4, 0.02, mat("#3a3f48"), 0, 0.17, -0.02);
      const t = textTex(["TOTAL", "Rp 32.500"], "#0a2a1a", "#b8ffd0", 220, 140, "bold 38px sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.25), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(0, 0.4, -0.12); face.rotation.x = -0.5; g.add(face);
      box(g, 0.5, 0.08, 0.42, mat("#d8dce0"), 0, 0.04, 0.0);
      box(g, 0.3, 0.005, 0.12, mat("#f8f8f8"), 0.0, 0.082, 0.12);
      hit(g, 0.7, 0.6, 0.55, 0, 0.28, 0);
    },
    indo_qris(g) { // QRIS 壓克力立牌
      box(g, 0.26, 0.02, 0.14, mat("#e8ecf0", { t: 0.6 }), 0, 0.01, 0);
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.012), mat("#ffffff", { t: 0.85 })); p.position.set(0, 0.18, -0.02); p.rotation.x = -0.12; g.add(p);
      const face = canvasTex(256, 360, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = RED; c.fillRect(0, 0, w, 64);
        c.fillStyle = "#ffffff"; c.font = "bold 50px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("QRIS", w / 2, 34);
        c.fillStyle = "#222"; c.font = "bold 22px sans-serif"; c.fillText("Scan & Bayar", w / 2, h - 22);
      });
      const f = new THREE.Mesh(new THREE.PlaneGeometry(0.23, 0.33), mat("#fff", { map: face, e: "#ffffff", ei: 0.25, emap: face })); f.position.set(0, 0.18, -0.012); f.rotation.x = -0.12; g.add(f);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), mat("#fff", { map: qrTex() })); q.position.set(0, 0.175, -0.004); q.rotation.x = -0.12; g.add(q);
      hit(g, 0.36, 0.42, 0.26, 0, 0.2, 0);
    },
    indo_pulsa(g) { // チャージ端末（isi pulsa / e-wallet）
      rbox(g, 0.34, 0.06, 0.3, 0.015, mat("#f0f2f4"), 0, 0.03, 0.02);
      const body = rbox(g, 0.32, 0.36, 0.05, 0.015, mat("#1f4f9a"), 0, 0.24, -0.08); body.rotation.x = -0.25;
      const scr = textTex(["ISI PULSA", "E-WALLET"], "#eaf4ff", BLUE, 220, 180, "bold 40px sans-serif");
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.24), mat("#fff", { map: scr, e: "#ffffff", ei: 0.45, emap: scr })); s.position.set(0, 0.27, -0.045); s.rotation.x = -0.25; g.add(s);
      for (let i = 0; i < 6; i++) box(g, 0.06, 0.012, 0.04, mat("#c8d0d8"), -0.08 + (i % 3) * 0.08, 0.062, 0.06 + Math.floor(i / 3) * 0.06);
      hit(g, 0.42, 0.5, 0.4, 0, 0.24, 0);
    },
    indo_bag(g) { // エコバッグ（tas belanja 布製購物袋）
      rbox(g, 0.36, 0.42, 0.16, 0.02, mat("#2f7fd0", { r: 0.8 }), 0, 0.21, 0);
      box(g, 0.365, 0.1, 0.165, mat(YELLOW), 0, 0.2, 0);
      for (const s of [-1, 1]) { const h = tor(g, 0.07, 0.012, mat("#1f5fa8"), s * 0.09, 0.44, 0); }
      rbox(g, 0.34, 0.06, 0.2, 0.02, mat("#e8e0c8", { r: 0.9 }), 0.02, 0.03, 0.2);
      hit(g, 0.5, 0.56, 0.45, 0, 0.26, 0.08);
    },
  };

  // 入口・ATM・咖啡區（前方）
  add("indo_promo", "indo_entry", -3.0, 0, 4.3, PI);
  { const mt = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.55), mat("#fff", { map: m0 })); mt.rotation.x = -PI / 2; mt.rotation.z = PI; mt.position.set(0, 0.05, 4.05); EN.add(mt); }
  add("indo_galon", "indo_entry", -5.35, 0, 2.9, PI / 2);
  add("indo_atm", "indo_entry", 5.45, 0, 3.9, PI);
  // Point Coffee 吧台（右側前方，面向店內 -x）
  add("indo_coffee", "indo_entry", 4.6, 0, 1.6, -PI / 2);
  // 貨架・冷飲區
  add("indo_chiller", "indo_aisle", -4.6, 0.0, -3.75, 0);
  add("indo_bread", "indo_aisle", -5.25, 0.68, -1.9, PI / 2);
  add("indo_noodle", "indo_aisle", -2.05, 1.01, -0.8, PI / 2);
  add("indo_snack", "indo_aisle", 0.05, 1.01, -0.8, PI / 2);

  // 結帳櫃檯（後牆右側）
  box(CK, 4.6, 1.0, 0.9, mat("#f0f2f4"), 3.8, 0.5, -4.25);
  box(CK, 4.7, 0.06, 1.0, mat("#e6ecf2"), 3.8, 1.03, -4.25);
  [[BLUE, 0.9], [YELLOW, 0.83], [RED, 0.78]].forEach(([c, y]) => box(CK, 4.6, 0.05, 0.02, mat(c), 3.8, y, -3.79));
  add("indo_register", "indo_checkout", 2.3, 1.06, -4.2, 0);
  add("indo_qris", "indo_checkout", 3.3, 1.06, -4.05, 0);
  add("indo_pulsa", "indo_checkout", 4.3, 1.06, -4.2, 0);
  add("indo_bag", "indo_checkout", 5.4, 1.06, -4.2, 0);
  // 自動門（裝飾）
  for (const s of [-1, 1]) box(EN, 1.15, 2.3, 0.04, glass, s * 0.6, 1.15, 4.8);
  box(EN, 2.6, 0.22, 0.2, mat("#e8eaec"), 0, 2.42, 4.8);
  return { rooms, objects, floors, H };
}
